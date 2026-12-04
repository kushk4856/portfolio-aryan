import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function MagneticCursor() {
  const [lensActive, setLensActive] = useState(false);
  const [cursorBadge, setCursorBadge] = useState('');
  
  const dotRef = useRef(null);
  const auraRef = useRef(null);
  const lensRef = useRef(null);
  const lensContentRef = useRef(null);

  const coordsRef = useRef({
    mouseX: window.innerWidth / 2,
    mouseY: window.innerHeight / 2,
    dotX: window.innerWidth / 2,
    dotY: window.innerHeight / 2,
    auraX: window.innerWidth / 2,
    auraY: window.innerHeight / 2,
    lensX: window.innerWidth / 2,
    lensY: window.innerHeight / 2,
    magneticTarget: null,
    currentTextTarget: null,
    clonedMirror: null
  });

  useEffect(() => {
    // Gracefully disable on touch screens
    const isTouch = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
    if (isTouch) return;

    document.body.classList.add('custom-cursor-active');

    const handleMouseMove = (e) => {
      coordsRef.current.mouseX = e.clientX;
      coordsRef.current.mouseY = e.clientY;

      // Update text mirror position inside the lens
      if (coordsRef.current.currentTextTarget && coordsRef.current.clonedMirror) {
        const targetRect = coordsRef.current.currentTextTarget.getBoundingClientRect();
        const lensRadius = 70; // half of 140px lens
        const relX = e.clientX - targetRect.left;
        const relY = e.clientY - targetRect.top;
        const scale = 1.25;

        const offsetX = lensRadius - relX * scale;
        const offsetY = lensRadius - relY * scale;

        coordsRef.current.clonedMirror.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(${scale})`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Setup interactive and text hover listeners
    const setupInteractivity = () => {
      // 1. Text elements triggering chromatic magnifying lens
      const textEls = document.querySelectorAll('h1, h2, h3, .section-subtitle, [data-magnify="true"]');
      textEls.forEach((el) => {
        el.addEventListener('mouseenter', () => {
          coordsRef.current.currentTextTarget = el;
          document.body.classList.add('lens-active');
          setLensActive(true);

          if (lensContentRef.current) {
            lensContentRef.current.innerHTML = '';
            const mirror = document.createElement('div');
            mirror.className = 'lens-text-mirror';
            
            const computed = window.getComputedStyle(el);
            mirror.style.fontSize = computed.fontSize;
            mirror.style.fontFamily = computed.fontFamily;
            mirror.style.fontWeight = computed.fontWeight;
            mirror.style.lineHeight = computed.lineHeight;
            mirror.style.letterSpacing = computed.letterSpacing;
            mirror.style.width = `${el.offsetWidth}px`;
            mirror.innerHTML = el.innerHTML;

            lensContentRef.current.appendChild(mirror);
            coordsRef.current.clonedMirror = mirror;
          }
        });

        el.addEventListener('mouseleave', () => {
          coordsRef.current.currentTextTarget = null;
          coordsRef.current.clonedMirror = null;
          document.body.classList.remove('lens-active');
          setLensActive(false);
          if (lensContentRef.current) lensContentRef.current.innerHTML = '';
        });
      });

      // 2. Interactive elements triggering magnetic aura & badge
      const interactiveEls = document.querySelectorAll('button, a, [data-cursor-badge]');
      interactiveEls.forEach((el) => {
        el.addEventListener('mouseenter', () => {
          coordsRef.current.magneticTarget = el;
          auraRef.current?.classList.add('hover-interactive');
          const badgeText = el.getAttribute('data-cursor-badge') || '';
          setCursorBadge(badgeText);
        });

        el.addEventListener('mouseleave', () => {
          coordsRef.current.magneticTarget = null;
          auraRef.current?.classList.remove('hover-interactive');
          setCursorBadge('');
          gsap.to(el, { x: 0, y: 0, duration: 0.35, ease: 'power2.out' });
        });

        el.addEventListener('mousemove', (e) => {
          if (coordsRef.current.magneticTarget === el) {
            const rect = el.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const deltaX = (e.clientX - centerX) * 0.22;
            const deltaY = (e.clientY - centerY) * 0.22;
            gsap.to(el, { x: deltaX, y: deltaY, duration: 0.15, ease: 'power1.out' });
          }
        });
      });
    };

    // Small delay to allow DOM nodes to mount
    const timer = setTimeout(setupInteractivity, 300);

    // Render loop
    let animFrameId;
    const renderLoop = () => {
      const c = coordsRef.current;
      
      c.dotX += (c.mouseX - c.dotX) * 0.85;
      c.dotY += (c.mouseY - c.dotY) * 0.85;

      if (dotRef.current) {
        dotRef.current.style.left = `${c.dotX}px`;
        dotRef.current.style.top = `${c.dotY}px`;
      }

      let targetAuraX = c.mouseX;
      let targetAuraY = c.mouseY;

      if (c.magneticTarget) {
        const rect = c.magneticTarget.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        targetAuraX = centerX + (c.mouseX - centerX) * 0.2;
        targetAuraY = centerY + (c.mouseY - centerY) * 0.2;
      }

      c.auraX += (targetAuraX - c.auraX) * 0.2;
      c.auraY += (targetAuraY - c.auraY) * 0.2;

      if (auraRef.current) {
        auraRef.current.style.left = `${c.auraX}px`;
        auraRef.current.style.top = `${c.auraY}px`;
      }

      c.lensX += (c.mouseX - c.lensX) * 0.25;
      c.lensY += (c.mouseY - c.lensY) * 0.25;

      if (lensRef.current) {
        lensRef.current.style.left = `${c.lensX}px`;
        lensRef.current.style.top = `${c.lensY}px`;
      }

      animFrameId = requestAnimationFrame(renderLoop);
    };

    animFrameId = requestAnimationFrame(renderLoop);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(animFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      document.body.classList.remove('custom-cursor-active');
    };
  }, []);

  return (
    <>
      {/* SVG Chromatic Aberration Filter */}
      <svg style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }} aria-hidden="true">
        <defs>
          <filter id="chromatic-aberration" x="-30%" y="-30%" width="160%" height="160%">
            <feColorMatrix
              type="matrix"
              in="SourceGraphic"
              result="red"
              values="1 0 0 0 0
                      0 0 0 0 0
                      0 0 0 0 0
                      0 0 0 1 0"
            />
            <feOffset in="red" dx="4" dy="0" result="redOffset" />

            <feColorMatrix
              type="matrix"
              in="SourceGraphic"
              result="blue"
              values="0 0 0 0 0
                      0 0 0 0 0
                      0 0 1 0 0
                      0 0 0 1 0"
            />
            <feOffset in="blue" dx="-4" dy="0" result="blueOffset" />

            <feBlend mode="screen" in="redOffset" in2="SourceGraphic" result="blend1" />
            <feBlend mode="screen" in="blend1" in2="blueOffset" result="blend2" />
            <feGaussianBlur in="blend2" stdDeviation="0.45" />
          </filter>
        </defs>
      </svg>

      {/* Primary Dot */}
      <div ref={dotRef} className="cursor-dot" />

      {/* Trailing Aura */}
      <div ref={auraRef} className="cursor-aura">
        {cursorBadge && <span className="cursor-badge">{cursorBadge}</span>}
      </div>

      {/* Chromatic Aberration Magnifying Glass Lens */}
      <div ref={lensRef} className={`cursor-lens ${lensActive ? 'active' : ''}`}>
        <div ref={lensContentRef} style={{ position: 'absolute', inset: 0 }} />
      </div>
    </>
  );
}
