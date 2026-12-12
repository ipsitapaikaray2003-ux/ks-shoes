import React from 'react';
import { motion } from 'framer-motion';

/**
 * Custom vector brand marks & crisp private-label logo renderer.
 * Supports multiple finishes, badge shapes, custom accent colors, and uploaded logo images.
 */
export function BrandLogoLockup({
  preset = 'custom',
  customText = 'YOUR BRAND',
  customLogoUrl = null,
  accentColor = '#F5D882',
  finish = 'woven-patch', // 'woven-patch' | 'gold-foil' | 'white-print' | 'embossed'
  badgeShape = 'tag', // 'tag' | 'crest' | 'minimal'
  compact = false,
  darkSurface = true
}) {
  const displayLabel = (customText || 'YOUR BRAND').trim().toUpperCase().slice(0, 12) || 'YOUR BRAND';
  const isMiniCrest = badgeShape === 'crest';
  const effectiveFinish = badgeShape === 'minimal' && finish === 'woven-patch' ? 'gold-foil' : finish;

  const getFinishStyles = () => {
    switch (effectiveFinish) {
      case 'woven-patch':
        return {
          color: accentColor,
          stroke: accentColor,
          shadow: '0 1px 2px rgba(0, 0, 0, 0.75)',
          boxBg: 'linear-gradient(155deg, #1C1B18 0%, #09090B 100%)',
          boxBorder: `1px solid ${accentColor}`,
          boxShadow: '0 6px 16px rgba(0, 0, 0, 0.48), 0 1px 3px rgba(0, 0, 0, 0.6), inset 0 0 0 1px rgba(255, 255, 255, 0.07)'
        };
      case 'gold-foil':
        return {
          color: accentColor,
          stroke: accentColor,
          shadow: '0 1px 3px rgba(0, 0, 0, 0.9), 0 0 10px rgba(0, 0, 0, 0.45)',
          boxBg: 'transparent',
          boxBorder: 'none',
          boxShadow: 'none'
        };
      case 'embossed':
        return {
          color: '#181614',
          stroke: '#181614',
          shadow: '0 1px 0 rgba(255, 255, 255, 0.35)',
          boxBg: 'transparent',
          boxBorder: 'none',
          boxShadow: 'none'
        };
      case 'white-print':
        return {
          color: '#FFFFFF',
          stroke: '#FFFFFF',
          shadow: '0 1px 3px rgba(0, 0, 0, 0.85), 0 0 8px rgba(0, 0, 0, 0.4)',
          boxBg: 'transparent',
          boxBorder: 'none',
          boxShadow: 'none'
        };
      case 'brand-card':
      default:
        return {
          color: darkSurface ? '#FFFFFF' : '#121212',
          stroke: accentColor,
          shadow: 'none',
          boxBg: 'transparent',
          boxBorder: 'none',
          boxShadow: 'none'
        };
    }
  };

  const st = getFinishStyles();
  const hasBacking = effectiveFinish === 'woven-patch';

  const textStyle = {
    color: st.color,
    textShadow: st.shadow
  };

  const wrapperStyle = {
    display: 'inline-flex',
    flexDirection: isMiniCrest && preset === 'custom' && compact ? 'column' : 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: isMiniCrest && compact ? '2px' : (compact ? '4px' : '10px'),
    padding: hasBacking
      ? (isMiniCrest && compact ? '5px 8px' : (compact ? '4px 9px' : '6px 12px'))
      : '0',
    borderRadius: hasBacking ? (isMiniCrest ? '8px' : '4px') : '0',
    background: st.boxBg,
    border: st.boxBorder,
    boxShadow: st.boxShadow,
    maxWidth: compact ? (isMiniCrest ? '84px' : '108px') : 'none',
    whiteSpace: 'nowrap'
  };

  const renderWrognEmblem = (size) => (
    <svg width={size} height={size * 0.72} viewBox="0 0 56 40" fill="none" aria-hidden="true">
      <path
        d="M5 7L15 33L24 14L33 33L43 7"
        stroke={st.stroke}
        strokeWidth="5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path d="M46 7L51 15" stroke="#FF3366" strokeWidth="4.5" strokeLinecap="round" />
    </svg>
  );

  const renderKhadimsEmblem = (size) => (
    <svg width={size} height={size * 0.75} viewBox="0 0 56 42" fill="none" aria-hidden="true">
      <path
        d="M10 28L14 13L22 21L28 9L34 21L42 13L46 28H10Z"
        stroke={st.stroke}
        strokeWidth="2.8"
        strokeLinejoin="round"
        fill={st.stroke}
        fillOpacity="0.18"
      />
      <rect x="11" y="32" width="34" height="3.2" rx="1.6" fill={st.stroke} />
    </svg>
  );

  const renderLakhaniEmblem = (size) => (
    <svg width={size} height={size * 0.72} viewBox="0 0 58 42" fill="none" aria-hidden="true">
      <path d="M8 31L22 9H32L18 31H8Z" fill={st.stroke} />
      <path d="M24 31L35 14H44L33 31H24Z" fill={st.stroke} opacity="0.72" />
      <path d="M38 31L46 19H53L45 31H38Z" fill={st.stroke} opacity="0.45" />
    </svg>
  );

  const renderCustomEmblem = (size) => (
    <svg width={size} height={size * 0.85} viewBox="0 0 36 30" fill="none" aria-hidden="true">
      <path
        d="M18 2L33 9.5V20.5L18 28L3 20.5V9.5L18 2Z"
        stroke={st.stroke}
        strokeWidth="2.3"
        fill={st.stroke}
        fillOpacity="0.16"
      />
      <path
        d="M10.5 19.5L14.5 11.5L18 16.5L21.5 11.5L25.5 19.5"
        stroke={st.stroke}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  const emblemSize = compact ? 15 : 34;

  if (preset === 'wrogn') {
    return (
      <div style={wrapperStyle}>
        {renderWrognEmblem(emblemSize)}
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 0.95 }}>
          <span
            style={{
              fontFamily: '"Inter", sans-serif',
              fontWeight: 900,
              fontStyle: 'italic',
              fontSize: compact ? '0.62rem' : '1.65rem',
              letterSpacing: '-0.02em',
              ...textStyle
            }}
          >
            WROGN
          </span>
          {!compact && (
            <span
              style={{
                fontSize: '0.56rem',
                letterSpacing: '0.28em',
                fontWeight: 700,
                color: '#FF3366',
                marginTop: '4px'
              }}
            >
              CUSTOM OEM LINE
            </span>
          )}
        </div>
      </div>
    );
  }

  if (preset === 'khadims') {
    return (
      <div style={wrapperStyle}>
        {renderKhadimsEmblem(emblemSize)}
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 0.95 }}>
          <span
            style={{
              fontFamily: '"Playfair Display", serif',
              fontWeight: 800,
              fontSize: compact ? '0.56rem' : '1.65rem',
              letterSpacing: '0.06em',
              ...textStyle
            }}
          >
            KHADIM&apos;S
          </span>
          {!compact && (
            <span
              style={{
                fontSize: '0.56rem',
                letterSpacing: '0.28em',
                fontWeight: 700,
                color: '#C9A84C',
                marginTop: '4px'
              }}
            >
              HERITAGE CRAFT LINE
            </span>
          )}
        </div>
      </div>
    );
  }

  if (preset === 'lakhani') {
    return (
      <div style={wrapperStyle}>
        {renderLakhaniEmblem(emblemSize)}
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 0.95 }}>
          <span
            style={{
              fontFamily: '"Montserrat", sans-serif',
              fontWeight: 900,
              fontSize: compact ? '0.58rem' : '1.55rem',
              letterSpacing: '0.09em',
              ...textStyle
            }}
          >
            LAKHANI
          </span>
          {!compact && (
            <span
              style={{
                fontSize: '0.56rem',
                letterSpacing: '0.28em',
                fontWeight: 700,
                color: '#3498db',
                marginTop: '4px'
              }}
            >
              PERFORMANCE SERIES
            </span>
          )}
        </div>
      </div>
    );
  }

  if (customLogoUrl && preset === 'custom') {
    return (
      <div style={wrapperStyle}>
        <img
          src={customLogoUrl}
          alt={displayLabel}
          style={{
            maxHeight: compact ? '24px' : '44px',
            maxWidth: compact ? '68px' : '110px',
            width: 'auto',
            height: 'auto',
            objectFit: 'contain',
            display: 'block',
            filter: effectiveFinish === 'embossed'
              ? 'brightness(0.15) contrast(1.2)'
              : effectiveFinish === 'white-print'
                ? 'brightness(0) invert(1) drop-shadow(0 1px 4px rgba(0,0,0,0.65))'
                : 'drop-shadow(0 2px 5px rgba(0,0,0,0.45))'
          }}
        />
      </div>
    );
  }

  return (
    <div style={wrapperStyle}>
      {renderCustomEmblem(compact ? (isMiniCrest ? 17 : 14) : 26)}
      <span
        style={{
          fontFamily: 'var(--font-accent)',
          fontWeight: 800,
          fontSize: compact ? (isMiniCrest ? '0.46rem' : '0.54rem') : '1.05rem',
          letterSpacing: isMiniCrest ? '0.1em' : '0.12em',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          ...textStyle
        }}
      >
        {displayLabel}
      </span>
    </div>
  );
}

/**
 * Positions a customized brand logo directly onto a clean shoe photo panel.
 */
export function ShoeAppliedLogo({
  x = '44%',
  y = '58%',
  rotate = -3,
  scale = 1,
  preset = 'custom',
  customText = 'YOUR BRAND',
  customLogoUrl = null,
  accentColor = '#F5D882',
  finish = 'woven-patch',
  badgeShape = 'tag',
  showTargetZone = false
}) {
  return (
    <motion.div
      key={`${preset}-${customText}-${Boolean(customLogoUrl)}-${x}-${y}-${finish}-${badgeShape}-${scale}-${accentColor}`}
      initial={{ opacity: 0, x: '-50%', y: '-50%', rotate, scale: scale * 0.88 }}
      animate={{ opacity: 1, x: '-50%', y: '-50%', rotate, scale }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      style={{
        position: 'absolute',
        left: x,
        top: y,
        pointerEvents: 'none',
        zIndex: 4,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      {showTargetZone && (
        <div
          style={{
            position: 'absolute',
            inset: '-5px -7px',
            borderRadius: '6px',
            border: `1px solid ${accentColor}`,
            boxShadow: '0 0 0 1px rgba(0,0,0,0.22)'
          }}
        />
      )}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <BrandLogoLockup
          preset={preset}
          customText={customText}
          customLogoUrl={customLogoUrl}
          accentColor={accentColor}
          finish={finish}
          badgeShape={badgeShape}
          compact
        />
      </div>
    </motion.div>
  );
}
