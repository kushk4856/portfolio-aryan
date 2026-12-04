import React, { useEffect, useRef, useMemo } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ScrollReveal({
  children,
  scrollContainerRef,
  enableBlur = true,
  baseOpacity = 0.1,
  baseRotation = 2,
  blurStrength = 6,
  containerClassName = '',
  textClassName = '',
  rotationEnd = 'bottom bottom',
  wordAnimationEnd = 'bottom bottom'
}) {
  const containerRef = useRef(null);

  const words = useMemo(() => {
    if (typeof children !== 'string') return null;
    return children.split(/\s+/).filter(Boolean);
  }, [children]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const scroller = scrollContainerRef?.current || window;
    const wordElements = el.querySelectorAll('.scroll-reveal-word');

    const ctx = gsap.context(() => {
      if (wordElements.length > 0) {
        gsap.fromTo(
          wordElements,
          {
            opacity: baseOpacity,
            filter: enableBlur ? `blur(${blurStrength}px)` : 'blur(0px)',
            willChange: 'opacity, filter'
          },
          {
            ease: 'none',
            opacity: 1,
            filter: 'blur(0px)',
            stagger: 0.04,
            scrollTrigger: {
              trigger: el,
              scroller: scroller,
              start: 'top bottom-=15%',
              end: wordAnimationEnd,
              scrub: true
            }
          }
        );
      }

      if (baseRotation !== 0) {
        gsap.fromTo(
          el,
          {
            transformOrigin: '0% 50%',
            rotate: baseRotation
          },
          {
            ease: 'none',
            rotate: 0,
            scrollTrigger: {
              trigger: el,
              scroller: scroller,
              start: 'top bottom-=15%',
              end: rotationEnd,
              scrub: true
            }
          }
        );
      }
    }, el);

    return () => {
      ctx.revert();
    };
  }, [
    words,
    scrollContainerRef,
    enableBlur,
    baseOpacity,
    baseRotation,
    blurStrength,
    rotationEnd,
    wordAnimationEnd
  ]);

  return (
    <div ref={containerRef} className={`scroll-reveal-container ${containerClassName}`}>
      <p className={`scroll-reveal-text ${textClassName}`}>
        {words ? (
          words.map((word, i) => (
            <span
              key={i}
              className="scroll-reveal-word"
              style={{
                display: 'inline-block',
                marginRight: '0.28em',
                opacity: baseOpacity,
                filter: enableBlur ? `blur(${blurStrength}px)` : 'none',
                transition: 'color 0.2s ease'
              }}
            >
              {word}
            </span>
          ))
        ) : (
          children
        )}
      </p>
    </div>
  );
}
