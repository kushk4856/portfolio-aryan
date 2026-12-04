import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Database, Terminal, Activity } from 'lucide-react';

export default function DataAnalystVisual3D() {
  const mountRef = useRef(null);
  const [activeTab, setActiveTab] = useState('3d'); // '3d' | 'profile'

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let animationFrameId;
    const width = container.clientWidth || 400;
    const height = container.clientHeight || 440;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 5, 14);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Root interactive group
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 2. Data Analyst Elements:
    // A. 3D Concentric Analytical Data Grid & Bars
    const barCount = 28;
    const barMeshes = [];
    const barHeights = [];
    const barPhases = [];

    const barGeometry = new THREE.BoxGeometry(0.35, 1, 0.35);
    // Beveled look with edge geometry
    const edgesGeometry = new THREE.EdgesGeometry(barGeometry);

    const cyanColor = new THREE.Color(0x00f2fe);
    const purpleColor = new THREE.Color(0x8a2be2);
    const amberColor = new THREE.Color(0xf59e0b);

    for (let i = 0; i < barCount; i++) {
      const angle = (i / barCount) * Math.PI * 2;
      const radius = 3.6 + (i % 2 === 0 ? 0.6 : -0.4);
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;

      // Color interpolate around the circle
      const t = i / barCount;
      const barColor = t < 0.5 ? cyanColor.clone().lerp(purpleColor, t * 2) : purpleColor.clone().lerp(amberColor, (t - 0.5) * 2);

      const barMaterial = new THREE.MeshBasicMaterial({
        color: barColor,
        transparent: true,
        opacity: 0.72
      });

      const mesh = new THREE.Mesh(barGeometry, barMaterial);
      mesh.position.set(x, 0, z);

      // Edge outline for crisp cyber look
      const lineMaterial = new THREE.LineBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.35
      });
      const wireframe = new THREE.LineSegments(edgesGeometry, lineMaterial);
      mesh.add(wireframe);

      rootGroup.add(mesh);
      barMeshes.push(mesh);
      barHeights.push(1 + Math.random() * 2.5);
      barPhases.push(Math.random() * Math.PI * 2);
    }

    // B. Central Holographic Core (Data Prism / Icosahedron)
    const coreGeo = new THREE.IcosahedronGeometry(1.6, 1);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x00f2fe,
      wireframe: true,
      transparent: true,
      opacity: 0.45
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    // Inner glowing sphere
    const innerGeo = new THREE.SphereGeometry(0.85, 16, 16);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x4facfe,
      transparent: true,
      opacity: 0.25
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    coreMesh.add(innerMesh);

    // C. Orbital Elliptical Rings (Data Transmission Tiers)
    const createOrbitRing = (radiusX, radiusZ, rotX, colorHex) => {
      const curve = new THREE.EllipseCurve(0, 0, radiusX, radiusZ, 0, 2 * Math.PI, false, 0);
      const points = curve.getPoints(64);
      const ringGeo = new THREE.BufferGeometry().setFromPoints(points.map((p) => new THREE.Vector3(p.x, 0, p.y)));
      const ringMat = new THREE.LineBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity: 0.4
      });
      const ring = new THREE.Line(ringGeo, ringMat);
      ring.rotation.x = rotX;
      return ring;
    };

    const ring1 = createOrbitRing(4.8, 4.8, Math.PI / 3.5, 0x00f2fe);
    const ring2 = createOrbitRing(5.4, 5.4, -Math.PI / 4, 0x8a2be2);
    rootGroup.add(ring1);
    rootGroup.add(ring2);

    // D. Predictive Regression Spline Curve (Golden Trend Line)
    const curvePoints = [];
    const curveSegments = 16;
    for (let c = 0; c <= curveSegments; c++) {
      const u = c / curveSegments;
      const angle = u * Math.PI * 1.6 - Math.PI * 0.8;
      const r = 3.2;
      const px = Math.sin(angle) * r;
      const py = -1.2 + u * 3.2 + Math.sin(u * 6) * 0.4; // ascending trend
      const pz = Math.cos(angle) * r;
      curvePoints.push(new THREE.Vector3(px, py, pz));
    }
    const spline = new THREE.CatmullRomCurve3(curvePoints);
    const splineGeo = new THREE.BufferGeometry().setFromPoints(spline.getPoints(50));
    const splineMat = new THREE.LineBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.85,
      linewidth: 2
    });
    const trendLine = new THREE.Line(splineGeo, splineMat);
    rootGroup.add(trendLine);

    // E. Floating Data Packets (Traveling along spline)
    const packetGeo = new THREE.SphereGeometry(0.12, 8, 8);
    const packetMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const packetMesh = new THREE.Mesh(packetGeo, packetMat);
    rootGroup.add(packetMesh);

    // F. Ambient Floating Particles (Scatter cluster)
    const particleCount = 70;
    const pGeo = new THREE.BufferGeometry();
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      pPositions[i] = (Math.random() - 0.5) * 12;
      pPositions[i + 1] = (Math.random() - 0.5) * 8;
      pPositions[i + 2] = (Math.random() - 0.5) * 12;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x00f2fe,
      size: 0.08,
      transparent: true,
      opacity: 0.6
    });
    const particles = new THREE.Points(pGeo, pMat);
    rootGroup.add(particles);

    // 3. Mouse Interaction & Tilt
    let mouseX = 0;
    let mouseY = 0;
    let targetRotationX = 0.2;
    let targetRotationY = 0;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouseX = x;
      mouseY = y;
      targetRotationY = mouseX * 0.45;
      targetRotationX = 0.2 - mouseY * 0.3;
    };

    const handleMouseLeave = () => {
      targetRotationX = 0.2;
      targetRotationY = 0;
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);

    // 4. Animation Loop
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Smooth camera/root tilt
      rootGroup.rotation.y += (targetRotationY - rootGroup.rotation.y) * 0.05;
      rootGroup.rotation.x += (targetRotationX - rootGroup.rotation.x) * 0.05;

      // Base idle rotation
      rootGroup.rotation.y += 0.003;

      // Pulse bars like real-time data metrics
      for (let i = 0; i < barCount; i++) {
        const h = 1.0 + Math.sin(elapsed * 2.2 + barPhases[i]) * 0.9 + barHeights[i] * 0.5;
        barMeshes[i].scale.y = h;
        barMeshes[i].position.y = h / 2 - 1.2;
      }

      // Rotate core & rings
      coreMesh.rotation.y = elapsed * 0.4;
      coreMesh.rotation.x = elapsed * 0.2;
      ring1.rotation.z = elapsed * 0.3;
      ring2.rotation.z = -elapsed * 0.25;
      particles.rotation.y = elapsed * 0.05;

      // Move packet along trendline
      const progress = (elapsed * 0.25) % 1;
      const pointOnCurve = spline.getPointAt(progress);
      if (pointOnCurve) {
        packetMesh.position.copy(pointOnCurve);
      }

      renderer.render(scene, camera);
    };

    animate();

    // 5. Handle Resize
    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      barGeometry.dispose();
      edgesGeometry.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      pGeo.dispose();
      pMat.dispose();
    };
  }, []);

  return (
    <div className="data-visual-card" style={{ position: 'relative', width: '100%', maxWidth: '480px', margin: '0 auto' }}>
      {/* Outer Holographic Glow Shell */}
      <div
        style={{
          position: 'absolute',
          inset: -1,
          borderRadius: 'var(--radius-lg)',
          background: 'linear-gradient(135deg, rgba(0, 242, 254, 0.35), rgba(138, 43, 226, 0.2), rgba(245, 158, 11, 0.15))',
          filter: 'blur(16px)',
          opacity: 0.6,
          zIndex: 0
        }}
      />

      <div
        className="glass-panel"
        style={{
          position: 'relative',
          zIndex: 1,
          borderRadius: 'var(--radius-lg)',
          background: 'rgba(10, 16, 26, 0.82)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(0, 242, 254, 0.22)',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.6), inset 0 0 24px rgba(0, 242, 254, 0.05)',
          overflow: 'hidden'
        }}
      >
        {/* Top Cybernetic Status Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px 20px',
            borderBottom: '1px solid rgba(255, 255, 255, 0.07)',
            background: 'rgba(255, 255, 255, 0.02)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: 'var(--accent-cyan)',
                boxShadow: '0 0 10px var(--accent-cyan)'
              }}
            />
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                letterSpacing: '0.08em',
                color: 'var(--accent-cyan)',
                textTransform: 'uppercase',
                fontWeight: 600
              }}
            >
              SYS // DATA ENGINE ACTIVE
            </span>
          </div>

          {/* View Mode Toggle: 3D Hologram vs Profile Card */}
          <div
            style={{
              display: 'flex',
              background: 'rgba(255, 255, 255, 0.05)',
              borderRadius: 'var(--radius-full)',
              padding: '2px',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}
          >
            <button
              onClick={() => setActiveTab('3d')}
              style={{
                padding: '4px 10px',
                borderRadius: 'var(--radius-full)',
                border: 'none',
                background: activeTab === '3d' ? 'rgba(0, 242, 254, 0.2)' : 'transparent',
                color: activeTab === '3d' ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                fontSize: '0.72rem',
                fontWeight: 600,
                cursor: 'pointer',
                fontFamily: 'var(--font-mono)',
                transition: 'all 0.2s ease'
              }}
            >
              3D CORE
            </button>
            <button
              onClick={() => setActiveTab('profile')}
              style={{
                padding: '4px 10px',
                borderRadius: 'var(--radius-full)',
                border: 'none',
                background: activeTab === 'profile' ? 'rgba(0, 242, 254, 0.2)' : 'transparent',
                color: activeTab === 'profile' ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                fontSize: '0.72rem',
                fontWeight: 600,
                cursor: 'pointer',
                fontFamily: 'var(--font-mono)',
                transition: 'all 0.2s ease'
              }}
            >
              PROFILE
            </button>
          </div>
        </div>

        {/* Center Canvas / Profile Viewport */}
        <div style={{ position: 'relative', width: '100%', height: '350px' }}>
          {/* 3D WebGL Canvas Container */}
          <div
            ref={mountRef}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              opacity: activeTab === '3d' ? 1 : 0,
              pointerEvents: activeTab === '3d' ? 'auto' : 'none',
              transition: 'opacity 0.4s ease'
            }}
          />

          {/* Profile Card Viewport */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px',
              opacity: activeTab === 'profile' ? 1 : 0,
              pointerEvents: activeTab === 'profile' ? 'auto' : 'none',
              transition: 'opacity 0.4s ease',
              textAlign: 'center'
            }}
          >
            {/* Holographic Avatar Frame */}
            <div
              style={{
                position: 'relative',
                width: '120px',
                height: '120px',
                borderRadius: '50%',
                padding: 4,
                background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-violet))',
                marginBottom: 16,
                boxShadow: '0 0 24px rgba(0, 242, 254, 0.35)'
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #0e1a2e, #06090e)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '2px solid rgba(255, 255, 255, 0.1)',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                {/* Cyber Analyst Emblem Graphic */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'radial-gradient(circle at center, rgba(0, 242, 254, 0.15) 0%, transparent 70%)'
                  }}
                />
                <Database size={44} color="var(--accent-cyan)" />
              </div>

              {/* Status Badge */}
              <div
                style={{
                  position: 'absolute',
                  bottom: 2,
                  right: 4,
                  width: 26,
                  height: 26,
                  borderRadius: '50%',
                  background: '#06090e',
                  border: '2px solid var(--accent-cyan)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
                title="Active for Strategic Engagements"
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    backgroundColor: '#10b981'
                  }}
                />
              </div>
            </div>

            <h4 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff', marginBottom: 4 }}>
              Aryan
            </h4>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--accent-cyan)', marginBottom: 12 }}>
              Lead Data & BI Specialist
            </p>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5, maxWidth: '320px' }}>
              Specialized in scalable SQL pipelines, statistical modeling in Python, and high-impact executive decision systems.
            </p>
          </div>

          {/* Overlay Corner Brackets for High-Tech Aesthetic */}
          <div
            style={{
              position: 'absolute',
              top: 12,
              left: 12,
              width: 14,
              height: 14,
              borderTop: '2px solid rgba(0, 242, 254, 0.6)',
              borderLeft: '2px solid rgba(0, 242, 254, 0.6)',
              pointerEvents: 'none'
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 12,
              right: 12,
              width: 14,
              height: 14,
              borderBottom: '2px solid rgba(0, 242, 254, 0.6)',
              borderRight: '2px solid rgba(0, 242, 254, 0.6)',
              pointerEvents: 'none'
            }}
          />

          {/* Interactive Floating Metric Badge */}
          {activeTab === '3d' && (
            <div
              style={{
                position: 'absolute',
                bottom: 12,
                left: 16,
                padding: '6px 12px',
                borderRadius: 'var(--radius-sm)',
                background: 'rgba(6, 9, 14, 0.75)',
                border: '1px solid rgba(0, 242, 254, 0.25)',
                backdropFilter: 'blur(8px)',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                pointerEvents: 'none'
              }}
            >
              <Activity size={12} color="var(--accent-cyan)" />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                LATENCY <strong style={{ color: 'var(--accent-cyan)' }}>14ms</strong> • ROWS/S <strong style={{ color: '#fff' }}>1.4M</strong>
              </span>
            </div>
          )}
        </div>

        {/* Live SQL / Code Terminal Footer */}
        <div
          style={{
            padding: '14px 18px',
            borderTop: '1px solid rgba(255, 255, 255, 0.07)',
            background: 'rgba(4, 7, 12, 0.6)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4, color: 'var(--text-muted)' }}>
            <Terminal size={12} />
            <span>query_telemetry.sql</span>
          </div>
          <div style={{ color: 'var(--text-secondary)', overflowX: 'auto', whiteSpace: 'nowrap' }}>
            <span style={{ color: '#00f2fe' }}>SELECT</span> insight, roi_lift{' '}
            <span style={{ color: '#00f2fe' }}>FROM</span> analytics_lake{' '}
            <span style={{ color: '#00f2fe' }}>WHERE</span> impact ={' '}
            <span style={{ color: '#f59e0b' }}>'MAX'</span>;
          </div>
        </div>
      </div>
    </div>
  );
}
