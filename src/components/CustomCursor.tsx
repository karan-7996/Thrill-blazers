import React, { useEffect, useRef, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);

  const isRec =
    typeof window !== 'undefined' && window.location.search.includes('rec');

  useEffect(() => {
    const isFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!isFine) return;

    const handleMove = (e: MouseEvent) => {
      if (!visible) setVisible(true);
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
      const target = e.target as HTMLElement | null;
      const clickable = target?.closest(
        'a, button, input, select, textarea, label, [role="button"], [data-clickable="true"]'
      );
      setHovering(Boolean(clickable));
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);
    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [visible]);

  const baseSize = isRec ? 50 : 26;
  const hoverSize = isRec ? 58 : 38;
  const pressSize = isRec ? 62 : 44;
  const pressBorder = isRec ? 7 : 5;

  const size = pressed ? pressSize : hovering ? hoverSize : baseSize;

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="fixed top-0 left-0 pointer-events-none z-[10000] rounded-full hidden md:block"
      style={{
        opacity: visible ? 1 : 0,
        width: `${size}px`,
        height: `${size}px`,
        marginLeft: `${-size / 2}px`,
        marginTop: `${-size / 2}px`,
        backgroundColor: pressed
          ? 'transparent'
          : hovering
            ? 'rgba(72, 62, 68, 0.35)'
            : 'rgba(72, 62, 68, 0.55)',
        border: pressed
          ? `${pressBorder}px solid rgba(20, 16, 18, 0.9)`
          : '0px solid transparent',
        transition:
          'width 0.25s cubic-bezier(0.16, 1, 0.3, 1), height 0.25s cubic-bezier(0.16, 1, 0.3, 1), margin-left 0.25s cubic-bezier(0.16, 1, 0.3, 1), margin-top 0.25s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.25s cubic-bezier(0.16, 1, 0.3, 1), border 0.2s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s ease',
        willChange: 'transform, width, height',
      }}
    />
  );
};
