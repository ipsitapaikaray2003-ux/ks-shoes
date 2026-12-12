import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function ScrollVideoAnimation() {
  const videoRef = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    canvas.width = 1;
    canvas.height = 1;

    let animationFrameId;

    const extractColor = () => {
      if (video.readyState >= 2 && !video.paused && !video.ended) {
        try {
          const sw = video.videoWidth;
          const sh = video.videoHeight;
          if (sw > 0 && sh > 0) {
            // Sample a patch from the center of the video where the shoe is
            ctx.drawImage(video, sw/2 - 50, sh/2 - 50, 100, 100, 0, 0, 1, 1);
            const frame = ctx.getImageData(0, 0, 1, 1).data;
            const r = frame[0];
            const g = frame[1];
            const b = frame[2];
            
            if (overlayRef.current) {
              // Create an Ambilight-like effect:
              // Transparent in the center so the shoe stays clear,
              // but tints the outer background to match the shoe's real-time color!
              overlayRef.current.style.background = `radial-gradient(circle at center, transparent 30%, rgba(${r}, ${g}, ${b}, 0.65) 100%)`;
            }
          }
        } catch (e) {
          // Ignore cross-origin canvas errors if they occur
        }
      }
      animationFrameId = requestAnimationFrame(extractColor);
    };

    video.addEventListener('play', extractColor);

    return () => {
      video.removeEventListener('play', extractColor);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div 
      className="scroll-video-container"
      style={{ height: '100vh', position: 'relative', background: '#000', overflow: 'hidden' }}
    >
      {/* Automated Background Video */}
      <video 
        ref={videoRef}
        src="/final_shoes.mp4"
        autoPlay 
        loop 
        muted 
        playsInline
        style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.02)' }}
      />

      {/* Dynamic Color Veil (Ambilight Effect) */}
      <div 
        ref={overlayRef}
        style={{ 
          position: 'absolute', 
          inset: 0, 
          pointerEvents: 'none',
          zIndex: 1,
          transition: 'background 0.1s ease-out'
        }} 
      />

      {/* Subtle Grain Texture SVG for cinematic feel */}
      <div style={{
        position: 'absolute',
        inset: '-50%',
        opacity: 0.13,
        mixBlendMode: 'multiply',
        pointerEvents: 'none',
        zIndex: 2,
        backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3'/></filter><rect width='140' height='140' filter='url(%23n)' opacity='.5'/></svg>")`
      }} />

      {/* Premium Content Overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        textAlign: 'left',
        padding: '6%',
        paddingTop: '8%',
        zIndex: 10,
        pointerEvents: 'none'
      }}>
        <div style={{ pointerEvents: 'auto', maxWidth: '580px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
          <h2 style={{ fontSize: 'clamp(36px, 5vw, 64px)', color: '#fff', margin: 0, fontWeight: 500, lineHeight: 1.1, letterSpacing: '-0.02em', textShadow: '0 4px 24px rgba(0,0,0,0.6)' }}>
            PREMIUM FOOTWEAR COLLECTION
          </h2>
          <p style={{
            marginTop: '18px',
            marginBottom: 0,
            fontSize: 'clamp(0.95rem, 1.3vw, 1.12rem)',
            color: 'rgba(245, 243, 239, 0.9)',
            lineHeight: 1.65,
            maxWidth: '500px',
            fontWeight: 400,
            textShadow: '0 2px 14px rgba(0,0,0,0.75)'
          }}>
            Every silhouette can be manufactured with <strong style={{ color: '#E8C97A', fontWeight: 600 }}>your own custom logo</strong> — personalize satin tongue tags, heel emblems, side prints, and private-label packaging to match your brand.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap', marginTop: '28px' }}>
            <Link to="/products" style={{
              display: 'inline-flex',
              padding: '14px 30px',
              backgroundColor: '#fff',
              color: '#000',
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: '0.86rem',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              borderRadius: '99px',
              boxShadow: '0 4px 15px rgba(0,0,0,0.25)'
            }}>
              Explore Collection
            </Link>
            <a
              href="#about-ks"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('about-ks')?.scrollIntoView({ behavior: 'smooth' });
              }}
              style={{
                display: 'inline-flex',
                padding: '14px 28px',
                background: 'linear-gradient(135deg, #C9A84C 0%, #E8C97A 100%)',
                color: '#111',
                textDecoration: 'none',
                fontWeight: 700,
                fontSize: '0.86rem',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                borderRadius: '99px',
                boxShadow: '0 6px 20px rgba(201,168,76,0.32)',
                cursor: 'pointer'
              }}
            >
              Customize Your Logo
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
