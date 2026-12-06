import { useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import './SpotlightCard.css';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
  tilt?: boolean;
}

export default function SpotlightCard({
  children,
  className = '',
  glowColor = 'rgba(34, 211, 238, 0.14)',
  tilt = true,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 50, y: 50, active: false, rx: 0, ry: 0 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const px = x / rect.width;
    const py = y / rect.height;
    const rx = tilt ? (0.5 - py) * 4.5 : 0;
    const ry = tilt ? (px - 0.5) * 4.5 : 0;

    setCoords({ x, y, active: true, rx, ry });
  };

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, active: false, rx: 0, ry: 0 }));
  };

  return (
    <motion.div
      ref={cardRef}
      className={`spotlight-card ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateX: coords.rx,
        rotateY: coords.ry,
      }}
      transition={{ type: 'spring', stiffness: 260, damping: 24, mass: 0.6 }}
      style={{ transformPerspective: 900 }}
    >
      <div
        className="spotlight-glow"
        aria-hidden="true"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${coords.x}px ${coords.y}px, ${glowColor}, transparent 72%)`,
        }}
      />
      <div className="spotlight-content">{children}</div>
    </motion.div>
  );
}
