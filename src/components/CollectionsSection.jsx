import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoeAppliedLogo } from './ShoeBrandStudioOverlay';

export default function CollectionsSection({ brandConfig }) {
  const [showLiveBrandOnGrid, setShowLiveBrandOnGrid] = useState(true);

  const brandName = brandConfig?.name || 'YOUR BRAND';
  const brandColor = brandConfig?.color || '#F5D882';
  const customLogoUrl = brandConfig?.logoUrl || null;
  const finish = brandConfig?.finish || 'woven-patch';
  const badgeShape = brandConfig?.badgeShape || 'tag';

  const customCategories = [
    { 
      id: 1, 
      title: 'Men Footwear', 
      subtitle: 'Custom', 
      image: '/assets/images/mens_collection.jpg',
      logoZone: { x: '38%', y: '51%', rotate: -2 },
      link: '/category?category=men'
    },
    { 
      id: 2, 
      title: 'Women Footwear', 
      subtitle: 'Custom', 
      image: '/assets/images/womens_collection.jpg',
      logoZone: { x: '38%', y: '51%', rotate: -2 },
      link: '/category?category=women'
    },
    { 
      id: 3, 
      title: 'Kids Footwear', 
      subtitle: 'Custom', 
      image: '/assets/images/kids_collection.jpg',
      logoZone: { x: '39%', y: '52%', rotate: -2 },
      link: '/category?category=kids'
    },
    { 
      id: 4, 
      title: 'Corporate Gifting', 
      subtitle: 'Custom', 
      image: '/assets/images/mfg_sneaker_packaging_ks_1790248098311.jpg',
      logoZone: { x: '34%', y: '37%', rotate: -6 },
      fullBleed: true,
      link: '/category?category=corporate'
    }
  ];

  return (
    <section className="section" id="collections" style={{ background: 'var(--black-main)', padding: '100px 5%' }}>
      <div className="container">
        <div className="section-head" style={{ marginBottom: '48px', textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(32px, 4vw, 48px)', textAlign: 'center', marginBottom: '20px', color: 'var(--text-primary)' }}>
            Browse Custom <span style={{ color: 'var(--accent-gold, #D6B45A)' }}>Brandable Footwear</span>
          </h2>
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', maxWidth: '640px', margin: '0 auto 24px auto' }}>
            Explore our unbranded production-ready collections — manufactured with premium materials and customized with your brand logo, tongue tag, and packaging.
          </p>

          <button
            type="button"
            onClick={() => setShowLiveBrandOnGrid(!showLiveBrandOnGrid)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 18px',
              borderRadius: '30px',
              background: showLiveBrandOnGrid ? 'rgba(214, 180, 90, 0.14)' : 'rgba(255,255,255,0.06)',
              border: `1px solid ${showLiveBrandOnGrid ? 'rgba(214, 180, 90, 0.45)' : 'rgba(255,255,255,0.16)'}`,
              color: showLiveBrandOnGrid ? '#F5D882' : '#AAA',
              fontSize: '0.72rem',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              cursor: 'pointer'
            }}
          >
            <span style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: showLiveBrandOnGrid ? brandColor : '#666'
            }} />
            <span>
              {showLiveBrandOnGrid
                ? `Live Previewing "${brandName.toUpperCase()}" Across Categories`
                : 'Showing Raw Unbranded Bases (Click to Preview Your Brand)'}
            </span>
          </button>
        </div>

        {/* 4-Column Custom Categories Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
          gap: '40px', 
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center'
        }}>
          {customCategories.map((cat, index) => (
            <motion.div 
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
            >
              {/* Category Shoe Card */}
              <motion.div 
                whileHover={{ scale: 1.04 }}
                transition={{ type: "spring", stiffness: 300 }}
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '210px',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  marginBottom: '24px',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                  border: '1px solid rgba(214,180,90,0.22)',
                  cursor: 'pointer',
                  background: cat.fullBleed ? '#0D0D10' : '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: cat.fullBleed ? '0' : '12px'
                }}
              >
                <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: cat.fullBleed ? '100%' : 'auto', height: cat.fullBleed ? '100%' : 'auto', maxWidth: '100%', maxHeight: '100%' }}>
                  <img 
                    src={cat.image} 
                    alt={cat.title} 
                    style={{
                      maxWidth: '100%',
                      maxHeight: cat.fullBleed ? '100%' : '185px',
                      width: cat.fullBleed ? '100%' : 'auto',
                      height: cat.fullBleed ? '100%' : 'auto',
                      objectFit: cat.fullBleed ? 'cover' : 'contain',
                      display: 'block'
                    }} 
                  />
                  {showLiveBrandOnGrid && (
                    <ShoeAppliedLogo
                      x={cat.logoZone.x}
                      y={cat.logoZone.y}
                      rotate={cat.logoZone.rotate}
                      scale={0.78}
                      preset="custom"
                      customText={brandName}
                      customLogoUrl={customLogoUrl}
                      accentColor={brandColor}
                      finish={finish}
                      badgeShape={badgeShape}
                      showTargetZone={false}
                    />
                  )}
                </div>
                <span style={{
                  position: 'absolute',
                  top: '10px',
                  right: '10px',
                  background: '#121212',
                  color: '#E8C97A',
                  border: '1px solid rgba(214,180,90,0.45)',
                  fontSize: '0.6rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  padding: '3px 9px',
                  borderRadius: '20px'
                }}>
                  Your Logo Ready
                </span>
              </motion.div>

              {/* Text & Button */}
              <h3 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '8px', fontWeight: '500' }}>
                {cat.title}
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '20px', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                {cat.subtitle}
              </p>
              <Link 
                to={cat.link}
                style={{
                  display: 'inline-block',
                  padding: '12px 32px',
                  background: 'linear-gradient(135deg, rgba(214,180,90,0.8) 0%, rgba(184,150,69,0.8) 100%)',
                  color: '#000',
                  textDecoration: 'none',
                  fontWeight: '600',
                  borderRadius: '4px',
                  transition: 'all 0.3s ease',
                  fontSize: '0.95rem'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(214,180,90,0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                Start Now
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
