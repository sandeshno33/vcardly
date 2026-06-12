import React, { useState, useEffect, useRef } from 'react';
import { useCurrentScale } from 'remotion';

export const Draggable: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [localScale, setLocalScale] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const initialPosition = useRef({ x: 0, y: 0 });
  const scale = useCurrentScale();

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = (e.clientX - dragStart.current.x) / scale;
      const dy = (e.clientY - dragStart.current.y) / scale;
      setPosition({
        x: initialPosition.current.x + dx,
        y: initialPosition.current.y + dy,
      });
    };

    const handlePointerUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('pointermove', handlePointerMove);
      window.addEventListener('pointerup', handlePointerUp);
    }

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [isDragging, scale]);

  return (
    <div
      onPointerDown={(e) => {
        setIsDragging(true);
        dragStart.current = { x: e.clientX, y: e.clientY };
        initialPosition.current = { ...position };
        e.stopPropagation();
      }}
      onWheel={(e) => {
        // Prevent default only if we are interacting directly
        e.stopPropagation();
        setLocalScale((s) => Math.max(0.1, Math.min(5, s - e.deltaY * 0.005)));
      }}
      style={{
        transform: `translate(${position.x}px, ${position.y}px) scale(${localScale})`,
        cursor: isDragging ? 'grabbing' : 'grab',
        userSelect: 'none',
        touchAction: 'none',
        position: 'relative'
      }}
    >
      {(isDragging || localScale !== 1) && (
        <div style={{
          position: 'absolute',
          top: -40,
          left: '50%',
          transform: 'translateX(-50%)',
          backgroundColor: 'rgba(0,102,255,0.9)',
          color: 'white',
          padding: '6px 12px',
          borderRadius: 8,
          fontSize: 16,
          fontWeight: 'bold',
          zIndex: 9999,
          pointerEvents: 'none',
          whiteSpace: 'nowrap',
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
        }}>
          x: {Math.round(position.x)} | y: {Math.round(position.y)} | scale: {localScale.toFixed(2)}x
        </div>
      )}
      <div style={{ pointerEvents: isDragging ? 'none' : 'auto' }}>
        {children}
      </div>
    </div>
  );
};
