import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Globe, Layers, Sparkles } from 'lucide-react';

export default function Data3DScene() {
  const mountRef = useRef(null);
  const [activeMode, setActiveMode] = useState('globe'); // 'globe' | 'cluster'
  const [activeTooltip, setActiveTooltip] = useState(null);

  const sceneStateRef = useRef({
    mode: 'globe',
    targetPositions: [],
    globePositions: [],
    clusterPositions: [],
    nodes: [],
    pins: []
  });

  useEffect(() => {
    sceneStateRef.current.mode = activeMode;
  }, [activeMode]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Scene, Camera & Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.z = 24;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });

    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 2. Data Points Setup
    const pointCount = 180;
    const globePositions = [];
    const clusterPositions = [];
    const colors = [];

    const colorCyan = new THREE.Color(0x00f2fe);
    const colorPurple = new THREE.Color(0x8a2be2);
    const colorGold = new THREE.Color(0xf59e0b);

    // K-Means Cluster Centroids
    const centroids = [
      new THREE.Vector3(-6, 3, 0), // High LTV Cohort
      new THREE.Vector3(6, 2, 2),  // At-Risk Churn
      new THREE.Vector3(0, -5, -2) // New Conversions
    ];

    for (let i = 0; i < pointCount; i++) {
      // Globe (Fibonacci sphere)
      const phi = Math.acos(-1 + (2 * i) / pointCount);
      const theta = Math.sqrt(pointCount * Math.PI) * phi;
      const r = 8.5 + (Math.random() - 0.5) * 0.8;

      const gx = r * Math.sin(phi) * Math.cos(theta);
      const gy = r * Math.sin(phi) * Math.sin(theta);
      const gz = r * Math.cos(phi);
      globePositions.push(gx, gy, gz);

      // K-Means Cluster assignment
      const clusterIdx = i % 3;
      const centroid = centroids[clusterIdx];
      const spread = 3.2;
      const cx = centroid.x + (Math.random() - 0.5) * spread;
      const cy = centroid.y + (Math.random() - 0.5) * spread;
      const cz = centroid.z + (Math.random() - 0.5) * spread;
      clusterPositions.push(cx, cy, cz);

      // Colors matching clusters
      let nodeColor;
      if (clusterIdx === 0) nodeColor = colorCyan;
      else if (clusterIdx === 1) nodeColor = colorGold;
      else nodeColor = colorPurple;

      colors.push(nodeColor.r, nodeColor.g, nodeColor.b);
    }

    sceneStateRef.current.globePositions = globePositions;
    sceneStateRef.current.clusterPositions = clusterPositions;

    // Current positions buffer
    const currentPositions = new Float32Array(globePositions);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(currentPositions, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

    // Circle texture
    const textureCanvas = document.createElement('canvas');
    textureCanvas.width = 64;
    textureCanvas.height = 64;
    const ctx = textureCanvas.getContext('2d');
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.3, 'rgba(0, 242, 254, 0.85)');
    grad.addColorStop(1, 'rgba(0, 242, 254, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
    const pointTexture = new THREE.CanvasTexture(textureCanvas);

    const pointMaterial = new THREE.PointsMaterial({
      size: 0.95,
      vertexColors: true,
      map: pointTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const pointsMesh = new THREE.Points(geometry, pointMaterial);
    rootGroup.add(pointsMesh);

    // 3. Network Constellation Lines
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x00f2fe,
      transparent: true,
      opacity: 0.16,
      blending: THREE.AdditiveBlending
    });

    const lineIndices = [];
    for (let i = 0; i < pointCount; i++) {
      for (let j = i + 1; j < pointCount; j++) {
        const dx = globePositions[i * 3] - globePositions[j * 3];
        const dy = globePositions[i * 3 + 1] - globePositions[j * 3 + 1];
        const dz = globePositions[i * 3 + 2] - globePositions[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 3.2) {
          lineIndices.push(i, j);
        }
      }
    }

    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute('position', geometry.getAttribute('position'));
    lineGeometry.setIndex(lineIndices);

    const lineMesh = new THREE.LineSegments(lineGeometry, lineMaterial);
    rootGroup.add(lineMesh);

    // 4. Orbital Cyber Rings
    const ringGeo1 = new THREE.TorusGeometry(10.5, 0.04, 16, 120);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x4facfe,
      transparent: true,
      opacity: 0.26,
      blending: THREE.AdditiveBlending
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 3;
    ring1.rotation.y = Math.PI / 6;
    rootGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(11.8, 0.03, 16, 120);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x8a2be2,
      transparent: true,
      opacity: 0.2,
      blending: THREE.AdditiveBlending
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI / 4;
    ring2.rotation.y = Math.PI / 4;
    rootGroup.add(ring2);

    // Interactive Key Data Coordinate Pins
    const pinData = [
      { x: 0, y: 7.2, z: 4.8, title: 'ETL Pipeline', desc: '10M+ Cleaned Rows' },
      { x: -6.5, y: -2.8, z: 5.2, title: 'XGBoost Churn', desc: '94% ROC-AUC' },
      { x: 5.8, y: 3.2, z: 4.5, title: 'Power BI DAX', desc: '48 Custom Measures' },
      { x: -4.5, y: 5.5, z: -3.8, title: 'SQL Tuning', desc: '4x Query Latency' }
    ];

    const pinMeshes = [];
    pinData.forEach((pin, idx) => {
      const pinGeo = new THREE.SphereGeometry(0.35, 16, 16);
      const pinMat = new THREE.MeshBasicMaterial({
        color: idx % 2 === 0 ? 0x00f2fe : 0xf59e0b
      });
      const mesh = new THREE.Mesh(pinGeo, pinMat);
      mesh.position.set(pin.x, pin.y, pin.z);
      mesh.userData = pin;
      rootGroup.add(mesh);
      pinMeshes.push(mesh);
    });

    // 5. Mouse Parallax Tracking
    let mouseX = 0;
    let mouseY = 0;
    let targetRotX = 0;
    let targetRotY = 0;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouseX = nx;
      mouseY = ny;
      targetRotY = mouseX * 0.45;
      targetRotX = -mouseY * 0.35;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    // 6. Animation Loop with Morphing Logic
    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);

      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      // Smooth rotation with inertia
      rootGroup.rotation.y += 0.0028;
      rootGroup.rotation.x += (targetRotX - rootGroup.rotation.x) * 0.05;
      rootGroup.rotation.y += (targetRotY - (rootGroup.rotation.y % (Math.PI * 2))) * 0.02;

      ring1.rotation.z = elapsed * 0.14;
      ring2.rotation.z = -elapsed * 0.1;

      // Pulse line opacity
      lineMaterial.opacity = 0.12 + Math.sin(elapsed * 2) * 0.06;

      // Morphing particle positions between Globe and K-Means Cluster
      const targetArr = sceneStateRef.current.mode === 'globe'
        ? sceneStateRef.current.globePositions
        : sceneStateRef.current.clusterPositions;

      const posAttr = geometry.attributes.position;
      const currentArr = posAttr.array;
      const lerpSpeed = 0.05;

      let hasChanged = false;
      for (let i = 0; i < currentArr.length; i++) {
        const diff = targetArr[i] - currentArr[i];
        if (Math.abs(diff) > 0.001) {
          currentArr[i] += diff * lerpSpeed;
          hasChanged = true;
        }
      }

      if (hasChanged) {
        posAttr.needsUpdate = true;
      }

      // Hide/Show rings and lines if in cluster mode
      if (sceneStateRef.current.mode === 'cluster') {
        ring1.visible = false;
        ring2.visible = false;
        lineMesh.visible = false;
      } else {
        ring1.visible = true;
        ring2.visible = true;
        lineMesh.visible = true;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      {/* Three.js canvas container */}
      <div ref={mountRef} style={{ width: '100%', height: '100%', display: 'block' }} />

      {/* 3D Scene Controls / Mode Switcher */}
      <div
        style={{
          position: 'absolute',
          bottom: 24,
          left: 24,
          display: 'flex',
          gap: 10,
          background: 'rgba(8, 12, 20, 0.85)',
          backdropFilter: 'blur(12px)',
          padding: '6px 10px',
          borderRadius: '9999px',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          zIndex: 10,
          pointerEvents: 'auto'
        }}
      >
        <button
          onClick={() => setActiveMode('globe')}
          data-cursor-badge="3D Globe"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '6px 14px',
            borderRadius: '9999px',
            background: activeMode === 'globe' ? 'rgba(0, 242, 254, 0.2)' : 'transparent',
            color: activeMode === 'globe' ? '#00f2fe' : '#94a3b8',
            border: activeMode === 'globe' ? '1px solid rgba(0, 242, 254, 0.4)' : '1px solid transparent',
            fontSize: '0.8rem',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
        >
          <Globe size={14} />
          <span>Data Topology</span>
        </button>

        <button
          onClick={() => setActiveMode('cluster')}
          data-cursor-badge="K-Means"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '6px 14px',
            borderRadius: '9999px',
            background: activeMode === 'cluster' ? 'rgba(168, 85, 247, 0.2)' : 'transparent',
            color: activeMode === 'cluster' ? '#c084fc' : '#94a3b8',
            border: activeMode === 'cluster' ? '1px solid rgba(168, 85, 247, 0.4)' : '1px solid transparent',
            fontSize: '0.8rem',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
        >
          <Layers size={14} />
          <span>K-Means 3D Clusters</span>
        </button>
      </div>
    </div>
  );
}
