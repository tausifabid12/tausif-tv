import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function AmbientLight() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const orb = document.createElement('div');
    orb.style.position = 'absolute';
    orb.style.width = '600px';
    orb.style.height = '600px';
    orb.style.borderRadius = '50%';
    orb.style.background = 'radial-gradient(circle, rgba(220,38,38,0.15) 0%, rgba(220,38,38,0) 70%)';
    orb.style.transform = 'translate(-50%, -50%)';
    orb.style.pointerEvents = 'none';
    orb.style.willChange = 'transform';
    orb.style.top = '0';
    orb.style.left = '0';
    orb.style.opacity = '0';
    orb.style.transition = 'opacity 0.5s ease';

    container.appendChild(orb);

    const handleMouseMove = (e: MouseEvent) => {
      orb.style.opacity = '1';
      const targetX = e.clientX - container.getBoundingClientRect().left;
      const targetY = e.clientY - container.getBoundingClientRect().top;
      gsap.to(orb, { x: targetX, y: targetY, duration: 1.5, ease: 'power2.out' });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (container.contains(orb)) {
        container.removeChild(orb);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    />
  );
}
