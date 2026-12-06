import React, { useRef, useState, useEffect, useCallback, ReactNode } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useReducedMotion
} from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

export interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  maxTilt?: number; // Maximum tilt angle in degrees (subtle default: 3 for crystal-clear readability)
  perspective?: number; // CSS perspective distance in px
  glowColor?: string; // Ambient shadow/glare color (default: emerald)
  scaleOnHover?: number; // Subtle hover scale factor (default: 1.01)
  showGlare?: boolean; // Specular light glare overlay (default: true)
}

/**
 * Tilt3DCard
 * Crystal-clear interactive card with subtle physics.
 * Optimized to preserve 100% sharp text antialiasing and subpixel font rendering.
 */
export const Tilt3DCard: React.FC<Tilt3DCardProps> = ({
  children,
  className = '',
  containerClassName = '',
  maxTilt = 3,
  perspective = 1000,
  glowColor = 'rgba(16, 185, 129, 0.16)',
  scaleOnHover = 1.01,
  showGlare = true
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { theme } = useTheme();
  const isLight = theme === 'light';

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const isCoarse = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
      setIsTouchDevice(isCoarse);
    }
  }, []);

  const shouldDisable3D = shouldReduceMotion || isTouchDevice;

  // Normalized cursor coordinates (-0.5 to 0.5 relative to card center)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const elevationRaw = useMotionValue(0);

  // Smooth springs for gentle motion
  const tiltSpringConfig = { stiffness: 260, damping: 26, mass: 0.5 };
  const elevationSpringConfig = { stiffness: 280, damping: 28, mass: 0.5 };

  const rawRotateX = useTransform(
    mouseY,
    [-0.5, 0.5],
    shouldDisable3D ? [0, 0] : [maxTilt, -maxTilt]
  );
  const rawRotateY = useTransform(
    mouseX,
    [-0.5, 0.5],
    shouldDisable3D ? [0, 0] : [-maxTilt, maxTilt]
  );

  const rotateX = useSpring(rawRotateX, tiltSpringConfig);
  const rotateY = useSpring(rawRotateY, tiltSpringConfig);
  const elevation = useSpring(elevationRaw, elevationSpringConfig);

  const scale = useTransform(
    elevation,
    [0, 1],
    [1, shouldDisable3D ? 1 : scaleOnHover]
  );

  // Dynamic shadow
  const shadowOffsetX = useTransform(mouseX, [-0.5, 0.5], [10, -10]);
  const shadowOffsetY = useTransform(mouseY, [-0.5, 0.5], [16, -2]);
  const shadowBlur = useTransform(elevation, [0, 1], [16, 32]);
  const shadowOpacity = useTransform(
    elevation,
    [0, 1],
    isLight ? [0.05, 0.12] : [0.25, 0.5]
  );
  const ambientBlur = useTransform(elevation, [0, 1], [20, 36]);

  const dynamicBoxShadow = useMotionTemplate`
    ${shadowOffsetX}px ${shadowOffsetY}px ${shadowBlur}px rgba(15, 23, 42, ${shadowOpacity}),
    0 12px ${ambientBlur}px -10px rgba(15, 23, 42, ${isLight ? '0.06' : '0.6'}),
    0 0 24px 0px ${glowColor}
  `;

  // Dynamic glare overlay
  const glareX = useTransform(mouseX, [-0.5, 0.5], [15, 85]);
  const glareY = useTransform(mouseY, [-0.5, 0.5], [15, 85]);
  const glareOpacity = useTransform(
    elevation,
    [0, 1],
    [0, shouldDisable3D ? 0 : 0.16]
  );

  const glareBackground = useMotionTemplate`
    radial-gradient(circle 320px at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.12) 0%, ${glowColor} 40%, transparent 75%)
  `;

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!cardRef.current || shouldDisable3D) return;

      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const normX = Math.max(-0.5, Math.min(0.5, x / rect.width - 0.5));
      const normY = Math.max(-0.5, Math.min(0.5, y / rect.height - 0.5));

      mouseX.set(normX);
      mouseY.set(normY);
    },
    [shouldDisable3D, mouseX, mouseY]
  );

  const handleMouseEnter = useCallback(() => {
    if (shouldDisable3D) return;
    setIsHovered(true);
    elevationRaw.set(1);
  }, [shouldDisable3D, elevationRaw]);

  const handleMouseLeave = useCallback(() => {
    if (shouldDisable3D) return;
    setIsHovered(false);
    elevationRaw.set(0);
    mouseX.set(0);
    mouseY.set(0);
  }, [shouldDisable3D, elevationRaw, mouseX, mouseY]);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: isHovered && !shouldDisable3D ? `${perspective}px` : 'none'
      }}
      className={`relative w-full ${containerClassName}`}
    >
      <motion.div
        style={{
          rotateX: isHovered && !shouldDisable3D ? rotateX : 0,
          rotateY: isHovered && !shouldDisable3D ? rotateY : 0,
          scale: isHovered && !shouldDisable3D ? scale : 1,
          boxShadow: dynamicBoxShadow,
          transformStyle: 'flat', // Keep flat to guarantee 100% crisp, unblurred text rendering
          backfaceVisibility: 'hidden',
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale'
        }}
        className={`w-full h-full relative rounded-2xl ${isHovered ? 'will-change-transform' : ''} ${className}`}
      >
        {/* Card Content with sharp vector text */}
        {children}

        {/* Specular Glare & Diagonal Light Sweep Overlay (Desktop hover only) */}
        {showGlare && !shouldDisable3D && isHovered && (
          <>
            <motion.div
              className="absolute inset-0 pointer-events-none rounded-2xl z-20 overflow-hidden"
              style={{
                opacity: glareOpacity,
                background: glareBackground
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none rounded-2xl z-20 overflow-hidden"
            >
              <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-white/25 dark:via-emerald-300/15 to-transparent animate-card-light-sweep" />
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
};
