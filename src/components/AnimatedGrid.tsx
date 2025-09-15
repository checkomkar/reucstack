"use client";

import { useEffect, useRef, useState } from "react";

// Deterministic random function using seed
function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

// Generate deterministic positions with random sizes
function generatePositions(count: number, seed: number = 12345) {
  const positions = [];
  for (let i = 0; i < count; i++) {
    positions.push({
      x: seededRandom(seed + i) * 100,
      y: seededRandom(seed + i + 1000) * 100,
      size: 3 + seededRandom(seed + i + 2000) * 17, // Random size between 3-20px
    });
  }
  return positions;
}

export default function AnimatedGrid() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [mounted, setMounted] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scrollOffset, setScrollOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setMounted(true);
    const svg = svgRef.current;
    if (!svg) return;

    // Create animation for the grid lines
    const animateGrid = () => {
      const lines = svg.querySelectorAll('.grid-line');
      lines.forEach((line, index) => {
        const delay = index * 0.1;
        (line as SVGElement).style.animationDelay = `${delay}s`;
      });
    };

    // Mouse move handler for interactive dots
    const handleMouseMove = (e: MouseEvent) => {
      const rect = svg.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setMousePos({ x, y });
    };

    // Scroll handler for parallax effect
    const handleScroll = () => {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const scrollX = window.scrollX;
        // More pronounced parallax factor for better visibility
        const parallaxFactor = 1.0;
        setScrollOffset({
          x: scrollX * parallaxFactor,
          y: scrollY * parallaxFactor
        });
      });
    };

    animateGrid();
    svg.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);

    return () => {
      svg.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Generate deterministic positions - increased dot count
  const dotPositions = generatePositions(40); // Increased from 20 to 40
  const shapePositions = generatePositions(8, 54321);

  if (!mounted) {
    return (
        <div className="absolute inset-0 overflow-hidden z-10">
        <svg
          className="w-full h-full opacity-60"
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
          style={{ pointerEvents: 'auto' }}
        >
          <defs>
            <pattern
              id="grid"
              width="3"
              height="3"
              patternUnits="userSpaceOnUse"
            >
              <path
                className="grid-line"
                d="M 3 0 L 0 0 0 3"
                fill="none"
                stroke="#1e3a8a"
                strokeWidth="0.15"
                strokeOpacity="0.7"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 overflow-hidden z-10">
      <svg
        ref={svgRef}
        className="w-full h-full opacity-60"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
        style={{ pointerEvents: 'auto' }}
      >
        <defs>
          <pattern
            id="grid"
            width="3"
            height="3"
            patternUnits="userSpaceOnUse"
          >
            <path
              className="grid-line"
              d="M 3 0 L 0 0 0 3"
              fill="none"
              stroke="#1e3a8a"
              strokeWidth="0.15"
              strokeOpacity="0.7"
              style={{
                animation: 'fadeInOut 3s ease-in-out infinite',
                animationFillMode: 'both'
              }}
            />
          </pattern>
        </defs>
        
        {/* Animated grid pattern */}
        <rect 
          width="150%" 
          height="150%" 
          x="-25%"
          y="-25%"
          fill="url(#grid)"
          style={{
            filter: `drop-shadow(0 0 2px rgba(30, 58, 138, 0.3))`,
            transform: `translate(${scrollOffset.x * 0.2}px, ${scrollOffset.y * 0.2}px)`
          }}
        />
        
        {/* Additional animated elements */}
        {dotPositions.map((pos, i) => {
          // Calculate distance from mouse for interaction
          const distance = Math.sqrt(
            Math.pow(pos.x - mousePos.x, 2) + Math.pow(pos.y - mousePos.y, 2)
          );
          const maxDistance = 25; // Maximum interaction distance
          const interactionFactor = Math.max(0, 1 - distance / maxDistance);
          
          // Calculate subtle movement towards mouse
          const moveX = (mousePos.x - pos.x) * interactionFactor * 0.1;
          const moveY = (mousePos.y - pos.y) * interactionFactor * 0.1;
          
          // Parallax effect for dots (slightly different speed than grid)
          const dotParallaxFactor = 0.1 + (i % 3) * 0.05; // Vary parallax speed by dot
          const parallaxX = (scrollOffset.x * dotParallaxFactor) / 10; // Convert to SVG units
          const parallaxY = (scrollOffset.y * dotParallaxFactor) / 10;
          
          return (
            <circle
              key={i}
              className="grid-dot"
              cx={pos.x + moveX + parallaxX}
              cy={pos.y + moveY + parallaxY}
              r={pos.size / 10} // Convert px to SVG units (divide by 10)
              fill={i % 4 === 0 ? "#1e3a8a" : i % 4 === 1 ? "#64748b" : i % 4 === 2 ? "#f8fafc" : "#1e40af"}
              opacity={0.4 + interactionFactor * 0.6} // More dramatic opacity change
              style={{
                animation: `pulse 4s ease-in-out infinite ${i * 0.2}s`,
                animationFillMode: 'both',
                transform: `scale(${1 + interactionFactor * 0.5})`, // More dramatic scaling
                transformOrigin: 'center',
                transition: 'all 0.2s ease-out',
                filter: interactionFactor > 0.5 ? 'drop-shadow(0 0 8px rgba(30, 58, 138, 0.5))' : 'none'
              }}
            />
          );
        })}
        
        {/* Floating geometric shapes */}
        {shapePositions.map((pos, i) => {
          // Parallax effect for shapes (different speed than dots)
          const shapeParallaxFactor = 0.08 + (i % 2) * 0.02;
          const parallaxX = (scrollOffset.x * shapeParallaxFactor) / 10; // Convert to SVG units
          const parallaxY = (scrollOffset.y * shapeParallaxFactor) / 10;
          
          return (
            <g key={`shape-${i}`}>
              <rect
                x={pos.x + parallaxX}
                y={pos.y + parallaxY}
                width="2"
                height="2"
                fill={i % 3 === 0 ? "#1e3a8a" : i % 3 === 1 ? "#64748b" : "#f8fafc"}
                opacity="0.6"
                style={{
                  animation: `float 6s ease-in-out infinite ${i * 0.5}s`,
                  animationFillMode: 'both'
                }}
              />
            </g>
          );
        })}
      </svg>
      
      <style jsx>{`
        @keyframes fadeInOut {
          0%, 100% {
            opacity: 0.1;
          }
          50% {
            opacity: 0.4;
          }
        }
        
        @keyframes pulse {
          0%, 100% {
            opacity: 0.2;
            transform: scale(1);
          }
          50% {
            opacity: 0.6;
            transform: scale(1.2);
          }
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
            opacity: 0.1;
          }
          25% {
            transform: translateY(-10px) rotate(90deg);
            opacity: 0.3;
          }
          50% {
            transform: translateY(-5px) rotate(180deg);
            opacity: 0.2;
          }
          75% {
            transform: translateY(-15px) rotate(270deg);
            opacity: 0.4;
          }
        }
      `}</style>
    </div>
  );
}
