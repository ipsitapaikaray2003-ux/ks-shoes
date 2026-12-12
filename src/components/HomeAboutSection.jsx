import React, { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Sparkles, SlidersHorizontal, Tag, Upload, X, Eye, Download, Layers } from 'lucide-react';
import { motion, useInView, animate, AnimatePresence } from 'framer-motion';
import { ShoeAppliedLogo } from './ShoeBrandStudioOverlay';

const AnimatedStat = ({ value }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: "-50px" });
  const [displayValue, setDisplayValue] = useState("0");

  useEffect(() => {
    const match = value.match(/(\d+)(.*)/);
    if (!match) {
      setDisplayValue(value);
      return;
    }
    
    const targetNumber = parseInt(match[1], 10);
    const suffix = match[2] || '';

    if (inView) {
      const controls = animate(0, targetNumber, {
        duration: 1.6,
        ease: "easeOut",
        onUpdate(val) {
          setDisplayValue(Math.floor(val) + suffix);
        }
      });
      return () => controls.stop();
    } else {
      setDisplayValue("0" + suffix);
    }
  }, [inView, value]);

  return <span ref={ref}>{displayValue}</span>;
};

// Unbranded base production models ready for custom OEM/private-label branding
const customizableShoeModels = [
  {
    id: 'knit-runner-base',
    name: 'Knit Runner Base',
    image: '/assets/images/product_1.jpg',
    code: 'OEM-RUN-01',
    category: 'Athletic Runner',
    details: 'Jacquard Knit • Custom Heel & Quarter Branding',
    zones: {
      side: { x: '44%', y: '58%', rotate: -3 },
      heel: { x: '79.5%', y: '64%', rotate: -7 },
      tongue: { x: '53.5%', y: '36%', rotate: -14 }
    }
  },
  {
    id: 'cushion-trainer-base',
    name: 'Cushion Trainer Base',
    image: '/assets/images/product_2.jpg',
    code: 'OEM-TRN-02',
    category: 'Cushion Trainer',
    details: 'Multi-Layer Upper • Quarter & Heel Logo Ready',
    zones: {
      side: { x: '50%', y: '57%', rotate: -4 },
      heel: { x: '78%', y: '54%', rotate: -5 },
      tongue: { x: '58.5%', y: '34%', rotate: -10 }
    }
  },
  {
    id: 'court-cupsole-base',
    name: 'Court Cupsole Base',
    image: '/assets/images/product_11.png',
    code: 'OEM-CRT-03',
    category: 'Streetwear Sneaker',
    details: 'Engineered Cupsole • Woven Tag & Deboss Ready',
    zones: {
      side: { x: '49%', y: '51%', rotate: -2 },
      heel: { x: '77%', y: '48%', rotate: -5 },
      tongue: { x: '56.5%', y: '24%', rotate: -14 }
    }
  },
  {
    id: 'marathon-runner-base',
    name: 'AeroMesh Marathon Base',
    image: '/assets/images/product_4.png',
    code: 'OEM-PRO-04',
    category: 'Performance Runner',
    details: 'Dual-Density Foam • Thermal Transfer Logo Ready',
    zones: {
      side: { x: '43%', y: '53%', rotate: -2 },
      heel: { x: '78%', y: '50%', rotate: -5 },
      tongue: { x: '55%', y: '23%', rotate: -12 }
    }
  }
];

const BRAND_COLOR_SWATCHES = [
  { id: '#F5D882', label: 'Royal Gold' },
  { id: '#FF4D6D', label: 'Crimson' },
  { id: '#60A5FA', label: 'Cobalt' },
  { id: '#34D399', label: 'Emerald' },
  { id: '#FFFFFF', label: 'Pure White' },
  { id: '#E89B6C', label: 'Copper' }
];

export default function HomeAboutSection({
  brandConfig,
  onBrandConfigChange,
  onShowToast
}) {
  const [selectedShoeIndex, setSelectedShoeIndex] = useState(0);
  const [localBrandName, setLocalBrandName] = useState('YOUR BRAND');
  const [localBrandColor, setLocalBrandColor] = useState('#F5D882');
  const [uploadedLogoUrl, setUploadedLogoUrl] = useState(null);
  const [placementZone, setPlacementZone] = useState('side'); // 'side' | 'heel' | 'tongue' | 'all'
  const [logoFinish, setLogoFinish] = useState('woven-patch'); // 'woven-patch' | 'gold-foil' | 'white-print' | 'embossed'
  const [badgeShape, setBadgeShape] = useState('tag'); // 'tag' | 'crest' | 'minimal'
  const [logoScale, setLogoScale] = useState(1.0);
  const [showZoneGuide, setShowZoneGuide] = useState(false);
  const [showRawBase, setShowRawBase] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const logoInputRef = useRef(null);

  const customBrandName = brandConfig?.name ?? localBrandName;
  const accentColor = brandConfig?.color ?? localBrandColor;

  const updateBrandConfig = (patch) => {
    if (patch.name !== undefined) setLocalBrandName(patch.name);
    if (patch.color !== undefined) setLocalBrandColor(patch.color);
    if (onBrandConfigChange) {
      onBrandConfigChange({
        name: patch.name !== undefined ? patch.name : customBrandName,
        color: patch.color !== undefined ? patch.color : accentColor,
        logoUrl: patch.logoUrl !== undefined ? patch.logoUrl : uploadedLogoUrl,
        finish: patch.finish !== undefined ? patch.finish : logoFinish,
        badgeShape: patch.badgeShape !== undefined ? patch.badgeShape : badgeShape
      });
    }
  };

  useEffect(() => {
    return () => {
      if (uploadedLogoUrl) URL.revokeObjectURL(uploadedLogoUrl);
    };
  }, [uploadedLogoUrl]);

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (uploadedLogoUrl) URL.revokeObjectURL(uploadedLogoUrl);
    const url = URL.createObjectURL(file);
    setUploadedLogoUrl(url);
    updateBrandConfig({ logoUrl: url });
    if (onShowToast) onShowToast('Your custom logo applied to live mockup!');
  };

  const handleStageMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 7, y: nx * 9 });
  };

  const currentShoe = customizableShoeModels[selectedShoeIndex];
  const activeZones = placementZone === 'all' ? ['side', 'heel', 'tongue'] : [placementZone];

  const handleDownloadMockup = async () => {
    try {
      const baseImg = new Image();
      baseImg.crossOrigin = 'anonymous';
      baseImg.src = currentShoe.image;
      await new Promise((res, rej) => {
        baseImg.onload = res;
        baseImg.onerror = rej;
      });

      const w = 1200;
      const h = 860;
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = '#F4F2EC';
      ctx.fillRect(0, 0, w, h);

      // Header bar
      ctx.fillStyle = '#121214';
      ctx.fillRect(0, 0, w, 92);
      ctx.fillStyle = accentColor;
      ctx.font = 'bold 24px Montserrat, sans-serif';
      const labelTitle = (customBrandName || 'YOUR BRAND').toUpperCase();
      ctx.fillText(`${labelTitle}  •  CUSTOM BRANDED MOCKUP`, 48, 56);
      ctx.fillStyle = '#9CA1AB';
      ctx.font = '600 18px Inter, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(`${currentShoe.name.toUpperCase()} (${currentShoe.code})`, w - 48, 55);
      ctx.textAlign = 'left';

      // Draw shoe image centered
      const stagePad = 60;
      const maxW = w - stagePad * 2;
      const maxH = h - 180;
      const ratio = Math.min(maxW / baseImg.width, maxH / baseImg.height);
      const dw = baseImg.width * ratio;
      const dh = baseImg.height * ratio;
      const dx = (w - dw) / 2;
      const dy = 112 + (maxH - dh) / 2;
      ctx.drawImage(baseImg, dx, dy, dw, dh);

      // Stamp custom logo(s) at selected zones
      let uploadedImg = null;
      if (uploadedLogoUrl) {
        uploadedImg = new Image();
        uploadedImg.src = uploadedLogoUrl;
        await new Promise((res) => {
          uploadedImg.onload = res;
          uploadedImg.onerror = res;
        });
      }

      for (const z of activeZones) {
        const coords = currentShoe.zones[z];
        const px = dx + (parseFloat(coords.x) / 100) * dw;
        const py = dy + (parseFloat(coords.y) / 100) * dh;
        const zScale = placementZone === 'all' && z !== 'side' ? logoScale * 0.78 : logoScale;

        ctx.save();
        ctx.translate(px, py);
        ctx.rotate((coords.rotate * Math.PI) / 180);
        ctx.scale(zScale, zScale);

        if (uploadedImg && uploadedImg.naturalWidth > 0) {
          const lr = Math.min(120 / uploadedImg.naturalWidth, 44 / uploadedImg.naturalHeight);
          const lw = uploadedImg.naturalWidth * lr;
          const lh = uploadedImg.naturalHeight * lr;
          if (logoFinish === 'woven-patch') {
            ctx.fillStyle = '#141416';
            ctx.strokeStyle = accentColor;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(-lw / 2 - 12, -lh / 2 - 8, lw + 24, lh + 16, 6);
            ctx.fill();
            ctx.stroke();
          }
          ctx.drawImage(uploadedImg, -lw / 2, -lh / 2, lw, lh);
        } else {
          ctx.font = 'bold 17px Montserrat, sans-serif';
          const tw = Math.min(ctx.measureText(labelTitle).width, 130);
          const bw = tw + 34;
          const bh = 38;
          if (logoFinish === 'woven-patch') {
            ctx.fillStyle = '#141416';
            ctx.strokeStyle = accentColor;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(-bw / 2, -bh / 2, bw, bh, 6);
            ctx.fill();
            ctx.stroke();
          }
          ctx.fillStyle = logoFinish === 'white-print' ? '#FFFFFF' : (logoFinish === 'embossed' ? '#181614' : accentColor);
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(labelTitle, 0, 1, 135);
        }
        ctx.restore();
      }

      // Bottom spec bar
      ctx.fillStyle = '#1A1A1D';
      ctx.fillRect(0, h - 56, w, 56);
      ctx.fillStyle = '#E8C97A';
      ctx.font = '600 16px Inter, sans-serif';
      ctx.fillText(`Finish: ${logoFinish.toUpperCase()}  •  Zone: ${placementZone === 'all' ? 'FULL BRAND KIT' : placementZone.toUpperCase()}  •  Custom Private-Label Footwear`, 48, h - 22);

      const link = document.createElement('a');
      link.download = `${labelTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'custom'}-shoe-mockup.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      if (onShowToast) onShowToast('Mockup PNG downloaded!');
    } catch {
      if (onShowToast) onShowToast('Could not export mockup image.');
    }
  };

  const contactPrefillUrl = `/contact?brand=${encodeURIComponent(customBrandName || 'YOUR BRAND')}&model=${encodeURIComponent(currentShoe.name)}&zone=${encodeURIComponent(placementZone)}&finish=${encodeURIComponent(logoFinish)}`;

  const companyStats = [
    { value: '250+', label: 'Designs & Prototypes', note: 'In-house development' },
    { value: '50K+', label: 'Monthly Capacity', note: 'Pairs manufactured' },
    { value: '98%', label: 'Quality Satisfaction', note: 'Rigorous QA standard' }
  ];

  return (
    <section 
      className="section" 
      id="about-ks" 
      style={{
        background: '#FAF9F6',
        padding: '110px 0 120px 0',
        position: 'relative',
        overflow: 'hidden',
        borderBottom: '1px solid rgba(0, 0, 0, 0.06)'
      }}
    >
      {/* Subtle luxury ambient background glows */}
      <div 
        style={{
          position: 'absolute',
          top: '-150px',
          right: '-100px',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(214, 180, 90, 0.08) 0%, rgba(250, 249, 246, 0) 70%)',
          pointerEvents: 'none',
          zIndex: 0
        }}
      />
      <div 
        style={{
          position: 'absolute',
          bottom: '-120px',
          left: '-80px',
          width: '450px',
          height: '450px',
          background: 'radial-gradient(circle, rgba(18, 18, 18, 0.03) 0%, rgba(250, 249, 246, 0) 70%)',
          pointerEvents: 'none',
          zIndex: 0
        }}
      />

      <div className="container-lg" style={{ position: 'relative', zIndex: 1 }}>
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: '64px',
            alignItems: 'center'
          }}
        >
          {/* Left: Authentic Shoe Studio Showcase */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ position: 'relative' }}
          >
            {/* Main Showcase Card */}
            <div 
              style={{
                borderRadius: '24px',
                background: '#FFFFFF',
                boxShadow: '0 30px 70px -15px rgba(0, 0, 0, 0.12), 0 0 1px rgba(0, 0, 0, 0.08)',
                border: '1px solid rgba(214, 180, 90, 0.25)',
                overflow: 'hidden',
                position: 'relative'
              }}
            >
              {/* Top Accent Strip */}
              <div 
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '14px 22px',
                  background: 'linear-gradient(90deg, #121212 0%, #1E1E1E 100%)',
                  borderBottom: '1px solid rgba(214, 180, 90, 0.25)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Sparkles size={14} color="var(--gold-primary)" />
                  <span style={{
                    fontSize: '0.72rem',
                    fontFamily: 'var(--font-accent)',
                    fontWeight: 800,
                    letterSpacing: '0.14em',
                    color: 'var(--gold-light)',
                    textTransform: 'uppercase'
                  }}>
                    Custom Branding Studio • Live Preview
                  </span>
                </div>
                <span style={{
                  fontSize: '0.66rem',
                  fontFamily: 'monospace',
                  color: 'rgba(255, 255, 255, 0.72)',
                  letterSpacing: '0.08em',
                  background: 'rgba(214, 180, 90, 0.14)',
                  border: '1px solid rgba(214, 180, 90, 0.3)',
                  padding: '3px 9px',
                  borderRadius: '4px'
                }}>
                  {currentShoe.code}
                </span>
              </div>

              {/* Main Shoe Image Frame with 3D Tilt & Compare Toggle */}
              <div 
                onMouseMove={handleStageMouseMove}
                onMouseLeave={() => setTilt({ x: 0, y: 0 })}
                style={{
                  position: 'relative',
                  height: '355px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '32px 24px 18px 24px',
                  background: `radial-gradient(circle at ${50 + tilt.y * 2}% ${50 - tilt.x * 2}%, #FFFFFF 0%, #EFECE4 100%)`,
                  perspective: '900px',
                  transition: 'background 0.2s ease'
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentShoe.id}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      rotateX: tilt.x,
                      rotateY: tilt.y
                    }}
                    exit={{ opacity: 0, scale: 1.04 }}
                    transition={{ duration: 0.25 }}
                    style={{
                      position: 'relative',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      maxWidth: '100%',
                      maxHeight: '300px',
                      transformStyle: 'preserve-3d'
                    }}
                  >
                    <img 
                      src={currentShoe.image} 
                      alt={`${currentShoe.name} — Custom Brand Preview`}
                      style={{
                        maxWidth: '100%',
                        maxHeight: '300px',
                        width: 'auto',
                        height: 'auto',
                        objectFit: 'contain',
                        display: 'block',
                        borderRadius: '10px',
                        filter: 'drop-shadow(0 22px 28px rgba(0, 0, 0, 0.16))'
                      }}
                    />

                    {/* Customized Brand Logo(s) Positioned Cleanly Inside Shoe Panel(s) */}
                    {!showRawBase && activeZones.map((zoneKey) => {
                      const zCoords = currentShoe.zones[zoneKey];
                      const zScale = placementZone === 'all' && zoneKey !== 'side' ? logoScale * 0.8 : logoScale;
                      return (
                        <ShoeAppliedLogo
                          key={zoneKey}
                          x={zCoords.x}
                          y={zCoords.y}
                          rotate={zCoords.rotate}
                          scale={zScale}
                          preset="custom"
                          customText={customBrandName}
                          customLogoUrl={uploadedLogoUrl}
                          accentColor={accentColor}
                          finish={logoFinish}
                          badgeShape={badgeShape}
                          showTargetZone={showZoneGuide}
                        />
                      );
                    })}
                  </motion.div>
                </AnimatePresence>

                {/* Top-Left Model Pill */}
                <div
                  style={{
                    position: 'absolute',
                    top: '12px',
                    left: '14px',
                    background: 'rgba(255, 255, 255, 0.94)',
                    backdropFilter: 'blur(8px)',
                    padding: '4px 10px',
                    borderRadius: '20px',
                    border: '1px solid rgba(18, 18, 18, 0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
                  }}
                >
                  <Tag size={11} color="#9C782F" />
                  <span style={{ fontSize: '0.62rem', color: '#1A1A1A', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                    {currentShoe.name}
                  </span>
                </div>

                {/* Top-Right Before/After Raw Shoe Compare & Download Actions */}
                <div style={{ position: 'absolute', top: '12px', right: '14px', display: 'flex', gap: '6px', zIndex: 6 }}>
                  <button
                    type="button"
                    onClick={() => setShowRawBase(!showRawBase)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      padding: '4px 10px',
                      borderRadius: '20px',
                      background: showRawBase ? '#121212' : 'rgba(255,255,255,0.94)',
                      color: showRawBase ? '#E8C97A' : '#1A1A1A',
                      border: showRawBase ? '1px solid #C9A84C' : '1px solid rgba(18,18,18,0.12)',
                      fontSize: '0.6rem',
                      fontWeight: 700,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      cursor: 'pointer',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
                    }}
                  >
                    <Eye size={11} />
                    <span>{showRawBase ? 'Show Branded' : 'Compare Raw'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadMockup}
                    title="Download custom shoe mockup PNG"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      padding: '4px 10px',
                      borderRadius: '20px',
                      background: 'rgba(18,18,18,0.9)',
                      color: '#E8C97A',
                      border: '1px solid rgba(201,168,76,0.45)',
                      fontSize: '0.6rem',
                      fontWeight: 700,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      cursor: 'pointer',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
                    }}
                  >
                    <Download size={11} />
                    <span>Save Mockup</span>
                  </button>
                </div>
              </div>

              {/* Clean Caption Strip Between Shoe Stage & Studio Controls */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '9px 18px',
                background: '#ECE9E1',
                borderTop: '1px solid rgba(0,0,0,0.06)',
                fontSize: '0.68rem',
                color: '#444',
                fontWeight: 600,
                gap: '8px',
                flexWrap: 'wrap'
              }}>
                <span>{currentShoe.details}</span>
                <span style={{ color: '#8B6914', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Live Private-Label Mockup
                </span>
              </div>

              {/* Interactive Private-Label Branding Controls Bar */}
              <div
                style={{
                  background: '#111113',
                  padding: '16px 18px',
                  borderTop: '1px solid rgba(214, 180, 90, 0.25)',
                  color: '#FFFFFF'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', gap: '8px', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                    <SlidersHorizontal size={13} color="var(--gold-primary)" />
                    <span style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--gold-light)' }}>
                      Customize Logo of Your Own Branding
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowZoneGuide(!showZoneGuide)}
                    style={{
                      background: showZoneGuide ? 'rgba(201,168,76,0.18)' : 'rgba(255,255,255,0.06)',
                      border: `1px solid ${showZoneGuide ? 'rgba(201,168,76,0.5)' : 'rgba(255,255,255,0.15)'}`,
                      color: showZoneGuide ? '#E8C97A' : '#AAA',
                      borderRadius: '14px',
                      padding: '3px 10px',
                      fontSize: '0.62rem',
                      fontWeight: 700,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      cursor: 'pointer'
                    }}
                  >
                    {showZoneGuide ? 'Zone Guide: On' : 'Zone Guide: Off'}
                  </button>
                </div>

                {/* Row 1: Custom Brand Name Input & Optional Logo Image Upload */}
                <div style={{ display: 'flex', gap: '8px', marginBottom: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
                  <input
                    type="text"
                    maxLength={14}
                    value={customBrandName}
                    onChange={(e) => {
                      if (uploadedLogoUrl) {
                        URL.revokeObjectURL(uploadedLogoUrl);
                        setUploadedLogoUrl(null);
                      }
                      setShowRawBase(false);
                      updateBrandConfig({ name: e.target.value, logoUrl: null });
                    }}
                    placeholder="Type your brand name..."
                    aria-label="Customize Logo of Your Own Branding"
                    style={{
                      flex: '1 1 150px',
                      minWidth: '140px',
                      padding: '7px 12px',
                      borderRadius: '6px',
                      background: 'rgba(255,255,255,0.08)',
                      border: '1px solid rgba(201,168,76,0.45)',
                      color: '#FFFFFF',
                      fontSize: '0.74rem',
                      fontWeight: 600,
                      letterSpacing: '0.06em',
                      outline: 'none'
                    }}
                  />

                  <input
                    ref={logoInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    style={{ display: 'none' }}
                  />
                  <button
                    type="button"
                    onClick={() => logoInputRef.current?.click()}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '7px 12px',
                      borderRadius: '6px',
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      letterSpacing: '0.05em',
                      textTransform: 'uppercase',
                      cursor: 'pointer',
                      border: '1px solid rgba(201,168,76,0.55)',
                      background: 'rgba(201, 168, 76, 0.18)',
                      color: '#E8C97A'
                    }}
                  >
                    <Upload size={12} />
                    <span>{uploadedLogoUrl ? 'Change Logo' : 'Upload Logo'}</span>
                  </button>

                  {uploadedLogoUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        URL.revokeObjectURL(uploadedLogoUrl);
                        setUploadedLogoUrl(null);
                        updateBrandConfig({ logoUrl: null });
                      }}
                      title="Clear uploaded logo"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        padding: '7px',
                        borderRadius: '6px',
                        border: '1px solid rgba(255,255,255,0.2)',
                        background: 'rgba(255,255,255,0.06)',
                        color: '#DDD',
                        cursor: 'pointer'
                      }}
                    >
                      <X size={13} />
                    </button>
                  )}
                </div>

                {/* Row 2: Placement Zone (with Full Brand Kit) & Brand Color Swatches */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '10px' }}>
                  <div style={{ display: 'flex', gap: '4px', alignItems: 'center', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '0.62rem', color: '#888', textTransform: 'uppercase', letterSpacing: '0.06em', marginRight: '2px' }}>Area:</span>
                    {[
                      { id: 'side', label: 'Side' },
                      { id: 'heel', label: 'Heel' },
                      { id: 'tongue', label: 'Tongue' },
                      { id: 'all', label: 'Full Kit', icon: <Layers size={10} /> }
                    ].map((zone) => (
                      <button
                        key={zone.id}
                        type="button"
                        onClick={() => {
                          setShowRawBase(false);
                          setPlacementZone(zone.id);
                        }}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          padding: '4px 9px',
                          borderRadius: '5px',
                          fontSize: '0.66rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          border: placementZone === zone.id ? '1px solid var(--gold-primary)' : '1px solid rgba(255,255,255,0.1)',
                          background: placementZone === zone.id ? 'var(--gold-primary)' : 'rgba(255,255,255,0.05)',
                          color: placementZone === zone.id ? '#111' : '#BBB'
                        }}
                      >
                        {zone.icon}
                        <span>{zone.label}</span>
                      </button>
                    ))}
                  </div>

                  {/* Color Swatches */}
                  <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.62rem', color: '#888', textTransform: 'uppercase', letterSpacing: '0.06em', marginRight: '2px' }}>Tone:</span>
                    {BRAND_COLOR_SWATCHES.map((sw) => (
                      <button
                        key={sw.id}
                        type="button"
                        title={sw.label}
                        onClick={() => {
                          setShowRawBase(false);
                          updateBrandConfig({ color: sw.id });
                        }}
                        style={{
                          width: '16px',
                          height: '16px',
                          borderRadius: '50%',
                          background: sw.id,
                          border: accentColor === sw.id ? '2px solid #FFFFFF' : '1px solid rgba(255,255,255,0.28)',
                          boxShadow: accentColor === sw.id ? `0 0 0 2px ${sw.id}` : 'none',
                          cursor: 'pointer',
                          padding: 0
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Row 3: Badge Style, Finish & Size */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  {/* Style/Shape */}
                  <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.62rem', color: '#888', textTransform: 'uppercase', letterSpacing: '0.06em', marginRight: '2px' }}>Style:</span>
                    {[
                      { id: 'tag', label: 'Tag', finish: 'woven-patch' },
                      { id: 'crest', label: 'Crest', finish: 'woven-patch' },
                      { id: 'minimal', label: 'Print', finish: 'gold-foil' }
                    ].map((sh) => (
                      <button
                        key={sh.id}
                        type="button"
                        onClick={() => {
                          setShowRawBase(false);
                          setBadgeShape(sh.id);
                          setLogoFinish(sh.finish);
                          updateBrandConfig({ badgeShape: sh.id, finish: sh.finish });
                        }}
                        style={{
                          padding: '4px 8px',
                          borderRadius: '5px',
                          fontSize: '0.66rem',
                          fontWeight: 600,
                          cursor: 'pointer',
                          border: badgeShape === sh.id ? '1px solid var(--gold-primary)' : '1px solid rgba(255,255,255,0.1)',
                          background: badgeShape === sh.id ? 'rgba(201,168,76,0.22)' : 'rgba(255,255,255,0.05)',
                          color: badgeShape === sh.id ? '#E8C97A' : '#BBB'
                        }}
                      >
                        {sh.label}
                      </button>
                    ))}
                  </div>

                  {/* Finish */}
                  <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.62rem', color: '#888', textTransform: 'uppercase', letterSpacing: '0.06em', marginRight: '2px' }}>Finish:</span>
                    {[
                      { id: 'woven-patch', label: 'Satin' },
                      { id: 'gold-foil', label: 'Metallic' },
                      { id: 'white-print', label: 'White' },
                      { id: 'embossed', label: 'Deboss' }
                    ].map((fin) => (
                      <button
                        key={fin.id}
                        type="button"
                        onClick={() => {
                          setShowRawBase(false);
                          setLogoFinish(fin.id);
                          updateBrandConfig({ finish: fin.id });
                        }}
                        style={{
                          padding: '4px 8px',
                          borderRadius: '5px',
                          fontSize: '0.66rem',
                          fontWeight: 600,
                          cursor: 'pointer',
                          border: logoFinish === fin.id ? '1px solid var(--gold-primary)' : '1px solid rgba(255,255,255,0.1)',
                          background: logoFinish === fin.id ? 'rgba(201,168,76,0.22)' : 'rgba(255,255,255,0.05)',
                          color: logoFinish === fin.id ? '#E8C97A' : '#BBB'
                        }}
                      >
                        {fin.label}
                      </button>
                    ))}
                  </div>

                  {/* Size */}
                  <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.62rem', color: '#888', textTransform: 'uppercase', letterSpacing: '0.06em', marginRight: '2px' }}>Size:</span>
                    {[
                      { val: 0.85, label: 'S' },
                      { val: 1.0, label: 'M' },
                      { val: 1.25, label: 'L' }
                    ].map((sz) => (
                      <button
                        key={sz.label}
                        type="button"
                        onClick={() => setLogoScale(sz.val)}
                        style={{
                          padding: '4px 8px',
                          borderRadius: '5px',
                          fontSize: '0.66rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          border: logoScale === sz.val ? '1px solid var(--gold-primary)' : '1px solid rgba(255,255,255,0.1)',
                          background: logoScale === sz.val ? 'var(--gold-primary)' : 'rgba(255,255,255,0.05)',
                          color: logoScale === sz.val ? '#111' : '#BBB'
                        }}
                      >
                        {sz.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Interactive Thumbnail Gallery Strip */}
              <div 
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 1fr)',
                  gap: '8px',
                  padding: '12px 16px',
                  background: '#FFFFFF',
                  borderTop: '1px solid rgba(0, 0, 0, 0.06)'
                }}
              >
                {customizableShoeModels.map((shoe, idx) => (
                  <button
                    key={shoe.id}
                    onClick={() => setSelectedShoeIndex(idx)}
                    type="button"
                    style={{
                      border: idx === selectedShoeIndex 
                        ? '2px solid var(--gold-primary)' 
                        : '1px solid rgba(0, 0, 0, 0.08)',
                      borderRadius: '10px',
                      padding: '4px',
                      background: idx === selectedShoeIndex ? '#FFFBF2' : '#F8F8F8',
                      cursor: 'pointer',
                      transition: 'all 0.25s ease',
                      outline: 'none',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center'
                    }}
                    title={shoe.name}
                  >
                    <img 
                      src={shoe.image} 
                      alt={shoe.name}
                      style={{
                        width: '100%',
                        height: '52px',
                        objectFit: 'contain'
                      }}
                    />
                    <span style={{
                      fontSize: '0.58rem',
                      fontWeight: 700,
                      color: idx === selectedShoeIndex ? '#121212' : '#777777',
                      marginTop: '2px',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      maxWidth: '100%'
                    }}>
                      {shoe.category}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* In-House Quality Assurance Seal */}
            <div 
              style={{
                position: 'absolute',
                top: '-16px',
                right: '-16px',
                background: '#121212',
                color: 'var(--gold-light)',
                border: '1.5px solid var(--gold-primary)',
                borderRadius: '50px',
                padding: '6px 16px',
                fontSize: '0.68rem',
                fontFamily: 'var(--font-accent)',
                fontWeight: 800,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                boxShadow: '0 10px 24px rgba(0, 0, 0, 0.2)',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <CheckCircle2 size={13} color="var(--gold-primary)" />
              Custom Branding Ready
            </div>
          </motion.div>

          {/* Right: Large Heading, Concise Description & Statistics Area */}
          <div>
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 14px',
                background: 'rgba(214, 180, 90, 0.12)',
                borderRadius: '30px',
                border: '1px solid rgba(214, 180, 90, 0.3)',
                marginBottom: '16px'
              }}
            >
              <span style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: 'var(--gold-primary)'
              }} />
              <span style={{
                fontSize: '0.72rem',
                fontFamily: 'var(--font-accent)',
                fontWeight: 800,
                letterSpacing: '0.15em',
                color: '#7A5C1B',
                textTransform: 'uppercase'
              }}>
                Modern Footwear Manufacturing
              </span>
            </motion.div>

            <motion.h2 
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              style={{
                fontSize: 'clamp(2.4rem, 4.4vw, 3.8rem)',
                lineHeight: 1.08,
                fontFamily: 'var(--font-accent)',
                fontWeight: 900,
                textTransform: 'uppercase',
                color: '#121212',
                letterSpacing: '-0.02em',
                margin: '0 0 20px 0'
              }}
            >
              ABOUT COMPANY
            </motion.h2>

            <div 
              style={{
                width: '60px',
                height: '3px',
                background: 'linear-gradient(90deg, var(--gold-primary) 0%, rgba(214, 180, 90, 0.1) 100%)',
                marginBottom: '26px'
              }}
            />

            {/* Single Approved Company Paragraph (Campus paragraph completely removed as requested) */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{
                fontSize: '1.08rem',
                color: '#333333',
                lineHeight: 1.8,
                marginBottom: '34px',
                fontWeight: 400
              }}
            >
              <strong style={{ color: '#121212', fontWeight: 700 }}>KS Enterprises</strong> is a trusted footwear manufacturing company established on 1 October 2025, specializing in the production of high-quality sports shoes. Since our inception, we have focused on delivering durable, stylish, and comfortable footwear that meets the evolving demands of the Indian footwear market.
            </motion.p>

            {/* Premium Stat Cards */}
            <div 
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                gap: '16px',
                marginBottom: '36px'
              }}
            >
              {companyStats.map((stat, i) => (
                <div 
                  key={i} 
                  style={{ 
                    display: 'flex', 
                    flexDirection: 'column',
                    padding: '20px 18px',
                    background: '#FFFFFF',
                    borderRadius: '16px',
                    border: '1px solid rgba(214, 180, 90, 0.25)',
                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.04)',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                >
                  <div 
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: '3px',
                      background: 'linear-gradient(90deg, var(--gold-primary) 0%, #121212 100%)'
                    }}
                  />
                  <span style={{
                    fontSize: 'clamp(1.7rem, 2.5vw, 2.3rem)',
                    fontFamily: 'var(--font-accent)',
                    fontWeight: 900,
                    color: '#9C782F',
                    lineHeight: 1,
                    letterSpacing: '-0.02em'
                  }}>
                    <AnimatedStat value={stat.value} />
                  </span>
                  <span style={{
                    fontSize: '0.72rem',
                    fontFamily: 'var(--font-accent)',
                    fontWeight: 800,
                    letterSpacing: '0.04em',
                    color: '#121212',
                    textTransform: 'uppercase',
                    marginTop: '8px'
                  }}>
                    {stat.label}
                  </span>
                  <span style={{
                    fontSize: '0.65rem',
                    color: '#777777',
                    marginTop: '3px'
                  }}>
                    {stat.note}
                  </span>
                </div>
              ))}
            </div>

            {/* Luxury Action Buttons */}
            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', alignItems: 'center' }}>
              <Link 
                to={contactPrefillUrl} 
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '14px 28px',
                  fontSize: '0.82rem',
                  fontFamily: 'var(--font-accent)',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  borderRadius: '8px',
                  background: 'linear-gradient(135deg, #C9A84C 0%, #E8C97A 100%)',
                  color: '#111111',
                  border: '1px solid rgba(214, 180, 90, 0.6)',
                  boxShadow: '0 10px 24px rgba(201, 168, 76, 0.25)',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease'
                }}
              >
                <span>Brand With Your Logo</span>
                <ArrowRight size={16} color="#111111" />
              </Link>

              <Link 
                to="/about" 
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '14px 28px',
                  fontSize: '0.82rem',
                  fontFamily: 'var(--font-accent)',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  borderRadius: '8px',
                  background: '#121212',
                  color: '#FFFFFF',
                  border: '1px solid rgba(214, 180, 90, 0.4)',
                  boxShadow: '0 10px 24px rgba(0, 0, 0, 0.15)',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#222222';
                  e.currentTarget.style.borderColor = 'var(--gold-primary)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 14px 28px rgba(0, 0, 0, 0.22)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#121212';
                  e.currentTarget.style.borderColor = 'rgba(214, 180, 90, 0.4)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 10px 24px rgba(0, 0, 0, 0.15)';
                }}
              >
                <span>About KS Enterprises</span>
                <ArrowRight size={16} color="var(--gold-primary)" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

