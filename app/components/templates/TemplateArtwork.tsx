'use client';

import React from 'react';
import { PaperPattern, TemplateBorderStyle, TemplateSymbol } from '@/app/types/template';

export function SacredMotif({
  symbol,
  primary,
  accent,
}: {
  symbol?: TemplateSymbol;
  primary: string;
  accent: string;
}) {
  if (!symbol || symbol === 'none') return null;

  switch (symbol) {
    case 'ganesha':
      return (
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '6px' }}>
          <svg width="58" height="58" viewBox="0 0 120 120" fill="none">
            {/* Sacred Aura */}
            <circle cx="60" cy="60" r="52" stroke={accent} strokeWidth="1.2" strokeDasharray="3 3" opacity="0.7" />
            <circle cx="60" cy="60" r="46" stroke={primary} strokeWidth="1" opacity="0.35" />
            {/* Crown / Mukut */}
            <path
              d="M44 36 C46 24, 54 16, 60 12 C66 16, 74 24, 76 36 Z"
              fill={accent}
              opacity="0.9"
            />
            <path d="M40 37 H80" stroke={primary} strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="60" cy="11" r="3" fill={primary} />
            {/* Ears */}
            <path
              d="M40 42 C24 38, 18 52, 26 66 C32 74, 40 70, 42 62"
              stroke={primary}
              strokeWidth="2.4"
              fill={`${accent}18`}
              strokeLinecap="round"
            />
            <path
              d="M80 42 C96 38, 102 52, 94 66 C88 74, 80 70, 78 62"
              stroke={primary}
              strokeWidth="2.4"
              fill={`${accent}18`}
              strokeLinecap="round"
            />
            {/* Head & Forehead Tilak */}
            <path
              d="M42 40 C42 32, 78 32, 78 40 C80 54, 74 68, 66 72 C62 74, 58 74, 54 72 C46 68, 40 54, 42 40 Z"
              fill={`${primary}12`}
              stroke={primary}
              strokeWidth="2.2"
            />
            <path d="M56 41 V49 M60 39 V50 M64 41 V49" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
            {/* Eyes */}
            <ellipse cx="51" cy="52" rx="3" ry="2" fill={primary} />
            <ellipse cx="69" cy="52" rx="3" ry="2" fill={primary} />
            {/* Graceful Curved Trunk */}
            <path
              d="M57 58 C57 70, 56 80, 64 86 C71 91, 79 87, 78 80 C77 76, 72 76, 71 79"
              stroke={primary}
              strokeWidth="4.2"
              strokeLinecap="round"
              fill="none"
            />
            {/* Tusks */}
            <path d="M48 66 Q43 72 47 75" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
            <path d="M72 66 Q77 70 74 73" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
            {/* Base Lotus Seat */}
            <path d="M36 96 Q60 88 84 96" stroke={accent} strokeWidth="2" strokeLinecap="round" />
            <circle cx="60" cy="99" r="2.5" fill={primary} />
          </svg>
        </div>
      );

    case 'om':
      return (
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '6px' }}>
          <svg width="54" height="54" viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="44" stroke={accent} strokeWidth="1.5" strokeDasharray="4 3" opacity="0.8" />
            <circle cx="50" cy="50" r="37" stroke={primary} strokeWidth="1.5" />
            <path
              d="M50 6 L54 14 L50 16 L46 14 Z M50 94 L54 86 L50 84 L46 86 Z M6 50 L14 46 L16 50 L14 54 Z M94 50 L86 46 L84 50 L86 54 Z"
              fill={accent}
            />
            <text
              x="50"
              y="62"
              textAnchor="middle"
              fill={primary}
              fontSize="38"
              fontWeight="700"
              fontFamily="var(--font-devanagari), serif"
            >
              ॐ
            </text>
          </svg>
        </div>
      );

    case 'swastik':
      return (
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '6px' }}>
          <svg width="48" height="48" viewBox="0 0 100 100" fill="none">
            <rect x="12" y="12" width="76" height="76" rx="10" stroke={accent} strokeWidth="1.8" fill={`${accent}10`} />
            <rect x="18" y="18" width="64" height="64" rx="6" stroke={primary} strokeWidth="1" opacity="0.4" />
            {/* Sacred Swastik */}
            <path
              d="M50 26 V74 M26 50 H74 M50 26 H70 M50 74 H30 M26 50 V30 M74 50 V70"
              stroke={primary}
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* 4 Auspicious Dots */}
            <circle cx="38" cy="38" r="3" fill={accent} />
            <circle cx="62" cy="38" r="3" fill={accent} />
            <circle cx="38" cy="62" r="3" fill={accent} />
            <circle cx="62" cy="62" r="3" fill={accent} />
          </svg>
        </div>
      );

    case 'lotus':
      return (
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '6px' }}>
          <svg width="64" height="44" viewBox="0 0 120 80" fill="none">
            <path d="M60 10 C50 28, 48 44, 60 62 C72 44, 70 28, 60 10 Z" fill={`${primary}20`} stroke={primary} strokeWidth="2" />
            <path d="M60 62 C44 50, 32 34, 34 18 C46 26, 54 42, 60 62 Z" fill={`${accent}20`} stroke={primary} strokeWidth="1.8" />
            <path d="M60 62 C76 50, 88 34, 86 18 C74 26, 66 42, 60 62 Z" fill={`${accent}20`} stroke={primary} strokeWidth="1.8" />
            <path d="M60 62 C36 58, 18 46, 14 32 C30 34, 46 46, 60 62 Z" fill={`${primary}12`} stroke={accent} strokeWidth="1.6" />
            <path d="M60 62 C84 58, 102 46, 106 32 C90 34, 74 46, 60 62 Z" fill={`${primary}12`} stroke={accent} strokeWidth="1.6" />
            <path d="M22 68 Q60 76 98 68" stroke={accent} strokeWidth="2" strokeLinecap="round" />
            <circle cx="60" cy="70" r="3" fill={primary} />
          </svg>
        </div>
      );

    case 'radha-krishna':
      return (
        <div style={{ textAlign: 'center', marginBottom: '8px' }}>
          <svg width="78" height="46" viewBox="0 0 160 90" fill="none" style={{ margin: '0 auto 4px auto' }}>
            {/* Peacock Feather */}
            <path d="M80 8 C66 14, 62 32, 74 42 C82 48, 92 40, 88 26 C86 18, 84 12, 80 8 Z" fill={`${accent}28`} stroke={primary} strokeWidth="1.8" />
            <circle cx="78" cy="28" r="6" fill={primary} />
            <circle cx="78" cy="28" r="2.5" fill={accent} />
            {/* Flute */}
            <line x1="25" y1="62" x2="135" y2="48" stroke={accent} strokeWidth="4" strokeLinecap="round" />
            <circle cx="52" cy="58.5" r="1.8" fill={primary} />
            <circle cx="66" cy="56.8" r="1.8" fill={primary} />
            <circle cx="80" cy="55" r="1.8" fill={primary} />
            <circle cx="94" cy="53.2" r="1.8" fill={primary} />
            <circle cx="108" cy="51.4" r="1.8" fill={primary} />
            <path d="M25 62 Q18 72 28 74" stroke={primary} strokeWidth="1.5" fill="none" />
          </svg>
          <div
            style={{
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '2.5px',
              color: primary,
              textTransform: 'uppercase',
            }}
          >
            ✦ Shree Radha Krishna Prasanna ✦
          </div>
        </div>
      );

    case 'islamic-crescent':
      return (
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '6px' }}>
          <svg width="52" height="52" viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="42" stroke={accent} strokeWidth="1.4" strokeDasharray="3 3" />
            <path
              d="M58 24 C42 24, 30 36, 30 50 C30 64, 42 76, 58 76 C47 72, 41 62, 41 50 C41 38, 47 28, 58 24 Z"
              fill={primary}
            />
            <polygon points="66,38 69,45 76,45 70,50 72,57 66,53 60,57 62,50 56,45 63,45" fill={accent} />
          </svg>
        </div>
      );

    case 'khanda':
      return (
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '6px' }}>
          <svg width="48" height="48" viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="20" stroke={primary} strokeWidth="4" />
            <path d="M50 14 V86" stroke={primary} strokeWidth="5" strokeLinecap="round" />
            <path d="M22 72 C24 44, 36 28, 46 24" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
            <path d="M78 72 C76 44, 64 28, 54 24" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
          </svg>
        </div>
      );

    default:
      return null;
  }
}

export function CornerFiligree({ primary, accent }: { primary: string; accent: string }) {
  return (
    <svg width="110" height="110" viewBox="0 0 110 110" fill="none">
      {/* Outer architectural bracket */}
      <path d="M4 104 V18 Q4 4 18 4 H104" stroke={accent} strokeWidth="2.5" />
      <path d="M12 104 V24 Q12 12 24 12 H104" stroke={primary} strokeWidth="1.2" opacity="0.65" />
      {/* Mughal scrollwork */}
      <path
        d="M16 16 C36 16, 46 26, 46 42 C46 54, 36 60, 26 56 C18 52, 20 40, 30 40"
        stroke={accent}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M16 16 C16 36, 26 46, 42 46 C54 46, 60 36, 56 26 C52 18, 40 20, 40 30"
        stroke={primary}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Rosette medallion */}
      <circle cx="22" cy="22" r="7" fill={accent} opacity="0.22" stroke={primary} strokeWidth="1.5" />
      <circle cx="22" cy="22" r="3" fill={primary} />
      {/* Tapered corner beads */}
      <circle cx="64" cy="18" r="2.2" fill={accent} />
      <circle cx="78" cy="14" r="1.6" fill={primary} />
      <circle cx="18" cy="64" r="2.2" fill={accent} />
      <circle cx="14" cy="78" r="1.6" fill={primary} />
    </svg>
  );
}

export function FloralCorner({ primary, accent }: { primary: string; accent: string }) {
  return (
    <svg width="115" height="115" viewBox="0 0 120 120" fill="none">
      {/* Vine stems */}
      <path d="M10 105 C14 62, 26 32, 105 10" stroke={accent} strokeWidth="1.6" opacity="0.75" />
      <path d="M16 86 C26 54, 48 30, 86 18" stroke={primary} strokeWidth="1.2" opacity="0.55" />
      {/* Leaves */}
      <path d="M26 54 C14 48, 12 36, 24 34 C30 42, 30 48, 26 54 Z" fill={`${accent}30`} stroke={accent} strokeWidth="1.2" />
      <path d="M54 26 C48 14, 36 12, 34 24 C42 30, 48 30, 54 26 Z" fill={`${accent}30`} stroke={accent} strokeWidth="1.2" />
      <path d="M18 76 C8 74, 8 64, 18 62 C22 68, 22 72, 18 76 Z" fill={`${primary}20`} stroke={primary} strokeWidth="1.1" />
      <path d="M76 18 C74 8, 64 8, 62 18 C68 22, 72 22, 76 18 Z" fill={`${primary}20`} stroke={primary} strokeWidth="1.1" />
      {/* Corner Blossom */}
      <circle cx="24" cy="24" r="11" fill={`${primary}18`} stroke={primary} strokeWidth="1.4" />
      <circle cx="24" cy="15" r="4.5" fill={`${accent}35`} stroke={primary} strokeWidth="1.1" />
      <circle cx="33" cy="24" r="4.5" fill={`${accent}35`} stroke={primary} strokeWidth="1.1" />
      <circle cx="24" cy="33" r="4.5" fill={`${accent}35`} stroke={primary} strokeWidth="1.1" />
      <circle cx="15" cy="24" r="4.5" fill={`${accent}35`} stroke={primary} strokeWidth="1.1" />
      <circle cx="24" cy="24" r="4" fill={accent} />
      {/* Secondary bud */}
      <circle cx="44" cy="40" r="4" fill={`${primary}25`} stroke={primary} strokeWidth="1.2" />
      <circle cx="44" cy="40" r="1.5" fill={accent} />
    </svg>
  );
}

export function MandalaCorner({ primary, accent }: { primary: string; accent: string }) {
  return (
    <svg width="110" height="110" viewBox="0 0 110 110" fill="none">
      <circle cx="0" cy="0" r="88" stroke={accent} strokeWidth="1.4" strokeDasharray="4 3" opacity="0.65" />
      <circle cx="0" cy="0" r="72" stroke={primary} strokeWidth="1.6" opacity="0.7" />
      <circle cx="0" cy="0" r="54" stroke={accent} strokeWidth="1.2" opacity="0.5" />
      <circle cx="0" cy="0" r="36" fill={`${accent}14`} stroke={primary} strokeWidth="1.5" />
      {[15, 35, 55, 75].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const x1 = Math.cos(rad) * 36;
        const y1 = Math.sin(rad) * 36;
        const x2 = Math.cos(rad) * 72;
        const y2 = Math.sin(rad) * 72;
        return (
          <g key={deg}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={accent} strokeWidth="1.2" opacity="0.7" />
            <circle cx={x2} cy={y2} r="3" fill={primary} opacity="0.75" />
          </g>
        );
      })}
    </svg>
  );
}

export function BorderLayer({
  borderStyle,
  primary,
  accent,
  secondary,
}: {
  borderStyle: TemplateBorderStyle;
  primary: string;
  accent: string;
  secondary: string;
}) {
  if (borderStyle === 'none') return null;

  const corners = (node: React.ReactNode) => (
    <div style={{ position: 'absolute', inset: '14px', pointerEvents: 'none', zIndex: 2 }}>
      <div style={{ position: 'absolute', top: 0, left: 0 }}>{node}</div>
      <div style={{ position: 'absolute', top: 0, right: 0, transform: 'scaleX(-1)' }}>{node}</div>
      <div style={{ position: 'absolute', bottom: 0, left: 0, transform: 'scaleY(-1)' }}>{node}</div>
      <div style={{ position: 'absolute', bottom: 0, right: 0, transform: 'scale(-1, -1)' }}>{node}</div>
    </div>
  );

  return (
    <>
      {/* Perimeter border lines */}
      {borderStyle === 'simple' && (
        <div
          style={{
            position: 'absolute',
            inset: '18px',
            border: `2px solid ${primary}`,
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />
      )}

      {borderStyle === 'double' && (
        <>
          <div
            style={{
              position: 'absolute',
              inset: '16px',
              border: `2.5px solid ${primary}`,
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: '22px',
              border: `1px solid ${accent}`,
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />
        </>
      )}

      {borderStyle === 'decorated' && (
        <>
          <div
            style={{
              position: 'absolute',
              inset: '16px',
              border: `3px solid ${primary}`,
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: '23px',
              border: `1.5px dashed ${accent}`,
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />
        </>
      )}

      {(borderStyle === 'gold-filigree-corners' || borderStyle === 'ornate-gold') && (
        <>
          <div
            style={{
              position: 'absolute',
              inset: '14px',
              border: `2px solid ${accent}`,
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: '20px',
              border: `1px solid ${primary}`,
              opacity: 0.45,
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />
          {corners(<CornerFiligree primary={primary} accent={accent} />)}
        </>
      )}

      {borderStyle === 'royal-vintage' && (
        <>
          <div
            style={{
              position: 'absolute',
              inset: '16px',
              border: `3px double ${primary}`,
              backgroundColor: 'transparent',
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: '24px',
              border: `1px solid ${accent}`,
              boxShadow: `inset 0 0 28px ${secondary}`,
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />
          {corners(<CornerFiligree primary={primary} accent={accent} />)}
        </>
      )}

      {borderStyle === 'mandala' && (
        <>
          <div
            style={{
              position: 'absolute',
              inset: '16px',
              border: `2px solid ${primary}`,
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: '22px',
              border: `1px solid ${accent}`,
              opacity: 0.6,
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />
          {corners(<MandalaCorner primary={primary} accent={accent} />)}
        </>
      )}

      {borderStyle === 'floral-corners' && (
        <>
          <div
            style={{
              position: 'absolute',
              inset: '18px',
              border: `1.5px solid ${accent}`,
              opacity: 0.65,
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />
          {corners(<FloralCorner primary={primary} accent={accent} />)}
        </>
      )}

      {borderStyle === 'editorial-frame' && (
        <>
          <div
            style={{
              position: 'absolute',
              inset: '18px',
              border: `1px solid ${primary}`,
              opacity: 0.28,
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: '18px',
              left: '18px',
              right: '18px',
              height: '5px',
              backgroundColor: primary,
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />
        </>
      )}
    </>
  );
}

export function PaperPatternLayer({
  pattern,
  primary,
  accent,
}: {
  pattern?: PaperPattern;
  primary: string;
  accent: string;
}) {
  if (!pattern || pattern === 'none') return null;

  if (pattern === 'parchment') {
    return (
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at center, transparent 52%, ${accent}16 100%)`,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
    );
  }

  if (pattern === 'mandala-wash') {
    return (
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: 0.045,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      >
        <svg width="560" height="560" viewBox="0 0 200 200" fill="none">
          <circle cx="100" cy="100" r="90" stroke={primary} strokeWidth="1.5" strokeDasharray="3 2" />
          <circle cx="100" cy="100" r="72" stroke={accent} strokeWidth="1.5" />
          <circle cx="100" cy="100" r="54" stroke={primary} strokeWidth="1.5" />
          <circle cx="100" cy="100" r="34" stroke={accent} strokeWidth="1.5" />
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const x = 100 + Math.cos(angle) * 72;
            const y = 100 + Math.sin(angle) * 72;
            return <circle key={i} cx={x} cy={y} r="18" stroke={primary} strokeWidth="1" />;
          })}
        </svg>
      </div>
    );
  }

  if (pattern === 'damask') {
    return (
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.04,
          backgroundImage: `radial-gradient(${primary} 1px, transparent 1px), radial-gradient(${accent} 1px, transparent 1px)`,
          backgroundSize: '28px 28px',
          backgroundPosition: '0 0, 14px 14px',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
    );
  }

  if (pattern === 'dots') {
    return (
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.06,
          backgroundImage: `radial-gradient(${accent} 1px, transparent 1px)`,
          backgroundSize: '18px 18px',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
    );
  }

  if (pattern === 'grid') {
    return (
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.035,
          backgroundImage: `linear-gradient(to right, ${primary} 1px, transparent 1px), linear-gradient(to bottom, ${primary} 1px, transparent 1px)`,
          backgroundSize: '32px 32px',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
    );
  }

  return null;
}

export function OrnamentalDivider({ primary, accent }: { primary: string; accent: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginTop: '4px' }}>
      <div style={{ height: '1px', flex: 1, backgroundColor: accent, opacity: 0.45 }} />
      <svg width="24" height="12" viewBox="0 0 24 12" fill="none">
        <polygon points="12,1 16,6 12,11 8,6" fill={accent} />
        <circle cx="3" cy="6" r="1.5" fill={primary} opacity="0.6" />
        <circle cx="21" cy="6" r="1.5" fill={primary} opacity="0.6" />
      </svg>
      <div style={{ height: '1px', flex: 1, backgroundColor: accent, opacity: 0.45 }} />
    </div>
  );
}
