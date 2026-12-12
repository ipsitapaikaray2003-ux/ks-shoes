import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Hero() {
  const containerRef = useRef(null);
  const [activePhase, setActivePhase] = useState(1);

  // Framer Motion scroll tracking
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const nextPhase = latest < 0.3 ? 1 : (latest < 0.65 ? 2 : 3);
    if (nextPhase !== activePhase) setActivePhase(nextPhase);
  });

  const scrollToBrandingStudio = (e) => {
    e.preventDefault();
    document.getElementById('about-ks')?.scrollIntoView({ behavior: 'smooth' });
  };

  // TEXT ANIMATIONS BASED ON SCROLL PROGRESS
  // We must define full ranges [0, ..., 1] to prevent overlapping/extrapolation bugs
  
  // Phase 1 (0 to 0.3)
  const opacity1 = useTransform(scrollYProgress, [0, 0.2, 0.3, 1], [1, 1, 0, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.2, 0.3, 1], [0, 0, -50, -50]);
  const scale1 = useTransform(scrollYProgress, [0, 0.3, 1], [1, 0.9, 0.9]);
  
  // Phase 2 (0.35 to 0.65)
  const opacity2 = useTransform(scrollYProgress, [0, 0.3, 0.4, 0.6, 0.7, 1], [0, 0, 1, 1, 0, 0]);
  const y2 = useTransform(scrollYProgress, [0, 0.3, 0.4, 0.6, 0.7, 1], [50, 50, 0, 0, -50, -50]);

  // Phase 3 (0.7 to 1)
  const opacity3 = useTransform(scrollYProgress, [0, 0.65, 0.75, 1], [0, 0, 1, 1]);
  const y3 = useTransform(scrollYProgress, [0, 0.65, 0.75, 1], [50, 50, 0, 0]);

  return (
    <section 
      ref={containerRef}
      style={{ 
        position: 'relative',
        width: '100%',
        height: '400vh', 
        backgroundColor: '#000', 
        fontFamily: '"Outfit", sans-serif' // Premium modern font
      }}
    >
      <div style={{
        position: 'sticky',
        top: 0,
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center'
      }}>
        {/* Video Background */}
        <video 
          src="/hero_sneaker_transform.mp4"
          autoPlay 
          loop 
          muted
          playsInline
          style={{ 
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '80% center', // Shifts focus point to the right natively without heavy transform
            transform: 'scale(1.05) translateX(2%)', // Smaller scale to reduce shoe size
            zIndex: 1
          }} 
        />
        
        {/* Darker Gradient Overlay for text readability on both sides */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(90deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.3) 25%, rgba(0,0,0,0.3) 75%, rgba(0,0,0,0.8) 100%)',
          zIndex: 2,
          pointerEvents: 'none'
        }} />

        {/* Text Container */}
        <div className="container-lg" style={{ 
          width: '100%', 
          height: '100%', 
          position: 'relative',
          zIndex: 10
        }}>
          
          {/* PHASE 1 TEXT */}
          <motion.div 
            style={{ 
              position: 'absolute',
              top: '27%',
              left: '2%',
              maxWidth: '520px',
              opacity: opacity1,
              y: y1,
              scale: scale1,
              pointerEvents: activePhase === 1 ? 'auto' : 'none',
              zIndex: activePhase === 1 ? 12 : 10
            }}
          >
            <div style={{
              fontSize: '0.8rem',
              fontWeight: 500,
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              color: '#E8C97A',
              marginBottom: '18px',
              display: 'flex',
              alignItems: 'center',
              gap: '14px'
            }}>
              <span style={{ width: '40px', height: '1px', backgroundColor: '#E8C97A' }}></span>
              CUSTOM LOGO BRANDING STUDIO
            </div>
            
            <h1 style={{
              fontSize: 'clamp(2.4rem, 4.4vw, 4.3rem)',
              fontWeight: 300,
              lineHeight: 1.08,
              letterSpacing: '-0.02em',
              color: '#FFF',
              margin: '0 0 22px 0'
            }}>
              Your Brand Logo.<br/>
              <strong style={{ fontWeight: 700 }}>Crafted on Every Pair.</strong>
            </h1>
            
            <p style={{
              fontSize: '1.05rem',
              lineHeight: 1.65,
              color: '#F5F3EF',
              fontWeight: 400,
              maxWidth: '90%',
              marginBottom: '28px',
              textShadow: '0 2px 10px rgba(0,0,0,0.55)'
            }}>
              Customize shoes with your own brand logo — satin tongue tags, heel crests, side prints &amp; bespoke private-label packaging tailored to your identity.
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
              <a
                href="#about-ks"
                onClick={scrollToBrandingStudio}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '13px 26px',
                  background: 'linear-gradient(135deg, #C9A84C 0%, #E8C97A 100%)',
                  color: '#111111',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  borderRadius: '4px',
                  boxShadow: '0 8px 22px rgba(201, 168, 76, 0.3)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              >
                Customize Your Logo
              </a>
              <Link
                to="/products"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '13px 24px',
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  color: '#FFFFFF',
                  border: '1px solid rgba(255, 255, 255, 0.35)',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  borderRadius: '4px',
                  backdropFilter: 'blur(6px)',
                  transition: 'all 0.3s ease'
                }}
              >
                Explore Collection
              </Link>
            </div>
          </motion.div>

          {/* PHASE 2 TEXT */}
          <motion.div 
            style={{ 
              position: 'absolute',
              top: '38%',
              right: '8%',
              maxWidth: '470px',
              textAlign: 'right',
              opacity: opacity2,
              y: y2,
              pointerEvents: 'none'
            }}
          >
            <div style={{
              fontSize: '0.8rem',
              fontWeight: 500,
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              color: '#E8C97A',
              marginBottom: '15px',
              display: 'flex',
              justifyContent: 'flex-end',
              alignItems: 'center',
              gap: '15px'
            }}>
              BESPOKE BRANDING <span style={{ width: '40px', height: '1px', backgroundColor: '#E8C97A' }}></span>
            </div>
            <h2 style={{
              fontSize: 'clamp(2rem, 3.5vw, 3.5rem)',
              fontWeight: 300,
              lineHeight: 1.1,
              color: '#FFF',
              margin: '0 0 20px 0'
            }}>
              Tailored To<br/>
              <strong style={{ fontWeight: 700 }}>Your Brand Identity</strong>
            </h2>
            <p style={{
              fontSize: '1.05rem',
              lineHeight: 1.6,
              color: '#FFF',
              fontWeight: 400,
              marginLeft: 'auto',
              maxWidth: '92%',
              textShadow: '0 2px 10px rgba(0,0,0,0.5)'
            }}>
              Personalize heel monograms, quarter patches, woven tongue labels, insoles, and custom-stamped boxes designed exclusively for your label.
            </p>
          </motion.div>

          {/* PHASE 3 TEXT & CTA */}
          <motion.div 
            style={{ 
              position: 'absolute',
              top: '30%',
              left: '2%',
              maxWidth: '510px',
              opacity: opacity3,
              y: y3,
              pointerEvents: activePhase === 3 ? 'auto' : 'none',
              zIndex: activePhase === 3 ? 12 : 10
            }}
          >
            <div style={{
              fontSize: '0.8rem',
              fontWeight: 500,
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              color: '#E8C97A',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '15px'
            }}>
              <span style={{ width: '40px', height: '1px', backgroundColor: '#E8C97A' }}></span>
              PRIVATE-LABEL EXCELLENCE
            </div>
            <h2 style={{
              fontSize: 'clamp(2.5rem, 4vw, 4rem)',
              fontWeight: 300,
              lineHeight: 1.1,
              color: '#FFF',
              margin: '0 0 24px 0'
            }}>
              Launch Shoes With<br/>
              <strong style={{ fontWeight: 700 }}>Your Own Logo</strong>
            </h2>
            <p style={{
              fontSize: '1.05rem',
              lineHeight: 1.6,
              color: '#FFF',
              marginBottom: '36px',
              fontWeight: 400,
              maxWidth: '88%',
              textShadow: '0 2px 10px rgba(0,0,0,0.5)'
            }}>
              Built for ambitious brands ready to customize every detail and scale with uncompromising OEM craftsmanship.
            </p>
            
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              flexWrap: 'wrap'
            }}>
              <a href="#about-ks" onClick={scrollToBrandingStudio} style={{
                display: 'inline-flex',
                padding: '15px 30px',
                background: 'linear-gradient(135deg, #C9A84C 0%, #E8C97A 100%)',
                color: '#111',
                fontSize: '0.85rem',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}>
                CUSTOMIZE YOUR BRAND
              </a>
              <Link to="/products" style={{
                display: 'inline-flex',
                padding: '15px 30px',
                backgroundColor: '#FFF',
                color: '#111',
                fontSize: '0.85rem',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                borderRadius: '4px',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = '#EEE';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = '#FFF';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
              >
                EXPLORE COLLECTION
              </Link>
            </div>
          </motion.div>

        </div>



      </div>
      
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700&display=swap');
        
        @media (max-width: 992px) {
          .container-lg {
            padding: 0 20px !important;
          }
          .container-lg > div {
            left: 5% !important;
            right: 5% !important;
            text-align: left !important; /* Keep it left aligned on mobile for consistency */
            max-width: 90% !important;
          }
          /* Override right alignment for phase 2 on mobile */
          .container-lg > div:nth-child(2) {
            text-align: left !important;
          }
          .container-lg > div:nth-child(2) > div {
            justify-content: flex-start !important;
            flex-direction: row-reverse;
          }
          .container-lg > div:nth-child(2) p {
            margin-left: 0 !important;
          }
        }
      `}</style>
    </section>
  );
}
