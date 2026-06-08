'use client';

import React from 'react';



const keyframesStyles = `
@keyframes orbFloat1 {
  0%   { transform: translate(0, 0) scale(1) rotate(0deg); }
  25%  { transform: translate(40px, 30px) scale(1.05) rotate(4deg); }
  50%  { transform: translate(80px, -20px) scale(0.96) rotate(-2deg); }
  75%  { transform: translate(30px, 40px) scale(1.02) rotate(6deg); }
  100% { transform: translate(0, 0) scale(1) rotate(0deg); }
}

@keyframes orbFloat2 {
  0%   { transform: translate(0, 0) scale(1) rotate(0deg); }
  25%  { transform: translate(-30px, 20px) scale(0.95) rotate(-3deg); }
  50%  { transform: translate(-60px, -30px) scale(1.04) rotate(4deg); }
  75%  { transform: translate(-20px, -40px) scale(0.98) rotate(-2deg); }
  100% { transform: translate(0, 0) scale(1) rotate(0deg); }
}

@keyframes orbFloat3 {
  0%   { transform: translate(0, 0) scale(1) rotate(0deg); }
  25%  { transform: translate(20px, -30px) scale(1.03) rotate(-4deg); }
  50%  { transform: translate(50px, 40px) scale(0.97) rotate(3deg); }
  75%  { transform: translate(20px, 20px) scale(1.01) rotate(-2deg); }
  100% { transform: translate(0, 0) scale(1) rotate(0deg); }
}

@keyframes noiseDrift {
  0%   { transform: translate(0, 0); }
  50%  { transform: translate(8px, -5px); }
  100% { transform: translate(0, 0); }
}
`;



interface OrbProps {

  hexColor: string;

  alpha: number;
  size: number;
  top: string;
  left: string;
  duration: number;
  delay?: number;
  animName: string;
}

const Orb = React.memo(function Orb({ hexColor, alpha, size, top, left, duration, delay = 0, animName }: OrbProps) {
  return (
    <div
      className="orb"
      style={{
        position: 'absolute',
        width: size,
        height: size,
        top,
        left,
        borderRadius: '50%',
        background: `radial-gradient(circle at 30% 30%, rgba(${hexColor}, ${alpha}), transparent 70%)`,
        filter: 'blur(80px)',
        willChange: 'transform',
        animation: `${animName} ${duration}s ease-in-out infinite`,
        animationDelay: `${delay}s`,
        pointerEvents: 'none',
        transition: 'background 300ms ease',
      }}
    />
  );
});



const NoiseOverlay = React.memo(function NoiseOverlay() {
  return (
    <div
      className="noise-overlay"
      style={{
        position: 'absolute',
        inset: 0,
        opacity: 'var(--mesh-noise-opacity)',
        mixBlendMode: 'soft-light',
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'repeat',
        backgroundSize: '256px 256px',
        willChange: 'transform',
        animation: 'noiseDrift 60s ease-in-out infinite',
        pointerEvents: 'none',
        transition: 'opacity 300ms ease',
      }}
    />
  );
});



export const MeshGradientBackground = React.memo(function MeshGradientBackground() {
  return (
    <>

      <style>{keyframesStyles}</style>


      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: -20,
          pointerEvents: 'none',
          background: 'var(--mesh-base)',
          transition: 'background 300ms ease',
        }}
      />


      <div
        className="mesh-bg"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: -15,
          overflow: 'hidden',
          pointerEvents: 'none',
        }}
      >

        <div className="orbs-container">

          <Orb
            hexColor="139, 92, 246"
            alpha={0.35}
            size={500}
            top="-15%"
            left="-10%"
            duration={90}
            animName="orbFloat1"
          />


          <Orb
            hexColor="59, 130, 246"
            alpha={0.28}
            size={450}
            top="-10%"
            left="80%"
            duration={85}
            delay={10}
            animName="orbFloat2"
          />


          <Orb
            hexColor="6, 182, 212"
            alpha={0.22}
            size={400}
            top="80%"
            left="75%"
            duration={100}
            delay={20}
            animName="orbFloat3"
          />
        </div>
      </div>


      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: -12,
          pointerEvents: 'none',
          background:
            'radial-gradient(ellipse at center, var(--mesh-overlay) 0%, transparent 70%)',
          transition: 'background 300ms ease',
        }}
      />


      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: -10,
          pointerEvents: 'none',
        }}
      >
        <NoiseOverlay />
      </div>


      <style>{`
        @media (max-width: 767px) {
          .orbs-container > .orb:nth-child(n + 2) { display: none !important; }
        }
      `}</style>
    </>
  );
});

export default MeshGradientBackground;