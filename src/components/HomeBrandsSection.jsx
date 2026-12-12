import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const brandsData = [
  {
    name: 'WROGN',
    color: '#FF3366',
    border: 'rgba(255, 51, 102, 0.28)',
    glow: 'rgba(255, 51, 102, 0.12)',
    fontFamily: '"Inter", sans-serif',
    fontWeight: 900,
    fontStyle: 'italic',
    letterSpacing: '-0.02em',
    logo: (
      <svg width="56" height="40" viewBox="0 0 56 40" fill="none" aria-hidden="true">
        <path
          d="M5 7L15 33L24 14L33 33L43 7"
          stroke="#FFFFFF"
          strokeWidth="5"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path d="M46 7L51 15" stroke="#FF3366" strokeWidth="4.5" strokeLinecap="round" />
      </svg>
    )
  },
  {
    name: "KHADIM'S",
    color: '#C9A84C',
    border: 'rgba(201, 168, 76, 0.34)',
    glow: 'rgba(201, 168, 76, 0.12)',
    fontFamily: '"Playfair Display", serif',
    fontWeight: 800,
    fontStyle: 'normal',
    letterSpacing: '0.06em',
    logo: (
      <svg width="56" height="42" viewBox="0 0 56 42" fill="none" aria-hidden="true">
        <path
          d="M10 28L14 13L22 21L28 9L34 21L42 13L46 28H10Z"
          stroke="#C9A84C"
          strokeWidth="2.8"
          strokeLinejoin="round"
          fill="#C9A84C"
          fillOpacity="0.18"
        />
        <rect x="11" y="32" width="34" height="3.2" rx="1.6" fill="#C9A84C" />
      </svg>
    )
  },
  {
    name: 'LAKHANI SHOES',
    color: '#3498DB',
    border: 'rgba(52, 152, 219, 0.28)',
    glow: 'rgba(52, 152, 219, 0.12)',
    fontFamily: '"Montserrat", sans-serif',
    fontWeight: 900,
    fontStyle: 'normal',
    letterSpacing: '0.08em',
    logo: (
      <svg width="58" height="42" viewBox="0 0 58 42" fill="none" aria-hidden="true">
        <path d="M8 31L22 9H32L18 31H8Z" fill="#3498DB" />
        <path d="M24 31L35 14H44L33 31H24Z" fill="#3498DB" fillOpacity="0.72" />
        <path d="M38 31L46 19H53L45 31H38Z" fill="#3498DB" fillOpacity="0.45" />
      </svg>
    )
  }
];

export default function HomeBrandsSection() {
  return (
    <section style={{ padding: '110px 5%', background: '#050505', color: '#fff', fontFamily: '"Inter", sans-serif' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '64px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span
            style={{
              color: 'var(--gold-primary)',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              fontSize: '0.82rem',
              fontWeight: 700,
              display: 'block',
              marginBottom: '18px'
            }}
          >
            Manufacturing Portfolio
          </span>
          <h2
            style={{
              color: '#fff',
              fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
              fontWeight: 800,
              margin: '0 0 18px 0',
              letterSpacing: '-0.02em'
            }}
          >
            Brands Under Our Umbrella
          </h2>
          <p style={{ color: '#999', maxWidth: '580px', margin: '0 auto', fontSize: '1.05rem', lineHeight: 1.6 }}>
            Trusted footwear labels partnering with us for precision manufacturing and private-label production.
          </p>
        </motion.div>
      </div>

      {/* Clean Logo & Brand Name Grid */}
      <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: '32px',
            alignItems: 'stretch'
          }}
        >
          {brandsData.map((brand, idx) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              style={{
                position: 'relative',
                background: 'linear-gradient(155deg, #131316 0%, #09090B 100%)',
                borderRadius: '20px',
                border: `1px solid ${brand.border}`,
                padding: '48px 28px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                boxShadow: `0 20px 40px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.05)`,
                overflow: 'hidden'
              }}
            >
              {/* Subtle Ambient Glow */}
              <div
                style={{
                  position: 'absolute',
                  top: '-40px',
                  width: '180px',
                  height: '180px',
                  borderRadius: '50%',
                  background: `radial-gradient(circle, ${brand.glow} 0%, transparent 70%)`,
                  pointerEvents: 'none'
                }}
              />

              {/* Brand Logo Emblem */}
              <div
                style={{
                  position: 'relative',
                  width: '88px',
                  height: '72px',
                  borderRadius: '16px',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: `1px solid ${brand.border}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '24px'
                }}
              >
                {brand.logo}
              </div>

              {/* Brand Name */}
              <h3
                style={{
                  fontFamily: brand.fontFamily,
                  fontWeight: brand.fontWeight,
                  fontStyle: brand.fontStyle,
                  letterSpacing: brand.letterSpacing,
                  fontSize: 'clamp(1.65rem, 2.5vw, 2.15rem)',
                  color: '#FFFFFF',
                  margin: 0,
                  lineHeight: 1.15
                }}
              >
                {brand.name}
              </h3>

              {/* Accent Underline */}
              <div
                style={{
                  width: '44px',
                  height: '2.5px',
                  borderRadius: '2px',
                  background: brand.color,
                  marginTop: '16px'
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* Clean CTA Link */}
        <div style={{ textAlign: 'center', marginTop: '48px' }}>
          <Link
            to="/contact"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '13px 28px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #C9A84C 0%, #E8C97A 100%)',
              color: '#111111',
              fontSize: '0.8rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              boxShadow: '0 8px 24px rgba(201, 168, 76, 0.22)'
            }}
          >
            <span>Add Your Brand Under Our Umbrella</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
