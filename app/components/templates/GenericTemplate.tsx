'use client';

import React from 'react';
import { BiodataForm, FieldVisibility, defaultFieldVisibility } from '@/app/types/biodata';
import { PhotoShape, TemplateConfig } from '@/app/types/template';
import { useLanguage } from '@/app/context/LanguageContext';
import {
  BorderLayer,
  OrnamentalDivider,
  PaperPatternLayer,
  SacredMotif,
} from './TemplateArtwork';

type Props = {
  data: BiodataForm;
  config: TemplateConfig;
  id?: string;
  visibility?: FieldVisibility;
  watermark?: boolean;
  photoShapeOverride?: PhotoShape;
};

type FieldItem = {
  label: string;
  value?: string;
  key?: keyof BiodataForm;
};

export default function GenericTemplate({
  data,
  config,
  id,
  visibility = defaultFieldVisibility,
  watermark = false,
  photoShapeOverride,
}: Props) {
  const { layout, colors, fonts, borderStyle, headerStyle, sectionStyle, symbol, paperPattern } = config;
  const photoShape = photoShapeOverride || config.photoShape || 'rounded';
  const { t } = useLanguage();

  const accent = colors.accent || colors.primary;
  const muted = colors.muted || colors.text;

  const isDarkTheme =
    colors.background.toLowerCase().startsWith('#0') ||
    colors.background.toLowerCase().startsWith('#1');

  const containerStyle: React.CSSProperties = {
    width: '794px',
    minHeight: '1123px',
    backgroundColor: colors.background,
    color: colors.text,
    fontFamily: fonts.body,
    padding: '40px 44px',
    position: 'relative',
    boxSizing: 'border-box',
    overflow: 'hidden',
    userSelect: 'none',
    boxShadow: '0 20px 50px rgba(0, 0, 0, 0.14)',
  };

  const getPhotoBorderRadius = (shape: PhotoShape): string => {
    switch (shape) {
      case 'circle':
        return '9999px';
      case 'arch':
        return '90px 90px 10px 10px';
      case 'oval':
        return '50% / 44%';
      default:
        return '10px';
    }
  };

  const renderPhoto = (size: 'sm' | 'md' | 'lg' = 'md') => {
    if (visibility.photo === false || !data.photo) return null;

    const dims =
      size === 'lg'
        ? { w: '176px', h: photoShape === 'circle' ? '176px' : '206px' }
        : size === 'sm'
          ? { w: '144px', h: photoShape === 'circle' ? '144px' : '172px' }
          : { w: '162px', h: photoShape === 'circle' ? '162px' : '196px' };

    return (
      <div style={{ display: 'inline-block', position: 'relative' }}>
        <div
          style={{
            padding: '4px',
            borderRadius: getPhotoBorderRadius(photoShape),
            border: `2px solid ${accent}`,
            backgroundColor: colors.background,
            boxShadow: `0 8px 22px ${isDarkTheme ? 'rgba(0,0,0,0.55)' : 'rgba(0,0,0,0.12)'}`,
          }}
        >
          <img
            src={data.photo}
            alt="Candidate Photo"
            crossOrigin="anonymous"
            style={{
              width: dims.w,
              height: dims.h,
              objectFit: 'cover',
              display: 'block',
              borderRadius: getPhotoBorderRadius(photoShape),
              border: `1.5px solid ${colors.primary}`,
            }}
          />
        </div>
      </div>
    );
  };

  // Collect custom fields per section
  const getCustomFields = (section: 'personal' | 'family' | 'contact'): FieldItem[] => {
    return (data.customFields || [])
      .filter((f) => ((!f.section && section === 'personal') || f.section === section) && f.value?.trim())
      .map((f) => ({ label: f.label || 'Info', value: f.value }));
  };

  const personalItems: FieldItem[] = [
    { label: t.form.fullName, value: data.name, key: 'name' },
    { label: t.form.dob, value: data.dateOfBirth, key: 'dateOfBirth' },
    { label: t.form.tob, value: data.timeOfBirth, key: 'timeOfBirth' },
    { label: t.form.pob, value: data.placeOfBirth, key: 'placeOfBirth' },
    { label: t.form.height, value: data.height, key: 'height' },
    { label: t.form.complexion, value: data.complexion, key: 'complexion' },
    { label: t.form.bloodGroup, value: data.bloodGroup, key: 'bloodGroup' },
    { label: t.form.religion, value: data.religious, key: 'religious' },
    { label: t.form.caste, value: data.caste, key: 'caste' },
    { label: t.form.subCaste, value: data.subCaste, key: 'subCaste' },
    { label: t.form.gotra, value: data.gotra, key: 'gotra' },
    { label: t.form.rashi, value: data.rashi, key: 'rashi' },
    { label: t.form.nakshatra, value: data.nakshatra, key: 'nakshatra' },
    { label: t.form.manglik, value: data.manglik, key: 'manglik' },
    { label: t.form.gan, value: data.gan, key: 'gan' },
    { label: t.form.education, value: data.education, key: 'education' },
    { label: t.form.occupation, value: data.occupation, key: 'occupation' },
    { label: t.form.salary, value: data.salary, key: 'salary' },
    { label: t.form.languages, value: data.languages, key: 'languages' },
    { label: t.form.hobbies, value: data.hobbies, key: 'hobbies' },
    ...getCustomFields('personal'),
  ];

  const familyItems: FieldItem[] = [
    { label: t.form.fatherName, value: data.fatherName, key: 'fatherName' },
    { label: t.form.fatherOcc, value: data.fatherOccupation, key: 'fatherOccupation' },
    { label: t.form.motherName, value: data.motherName, key: 'motherName' },
    { label: t.form.motherOcc, value: data.motherOccupation, key: 'motherOccupation' },
    { label: t.form.brothers, value: data.brothers, key: 'brothers' },
    { label: t.form.sisters, value: data.sisters, key: 'sisters' },
    ...getCustomFields('family'),
  ];

  const contactItems: FieldItem[] = [
    { label: t.form.contactPerson, value: data.contactPerson, key: 'contactPerson' },
    { label: t.form.contactNo, value: data.contactNumber, key: 'contactNumber' },
    { label: t.form.email, value: data.email, key: 'email' },
    { label: t.form.address, value: data.address, key: 'address' },
    ...getCustomFields('contact'),
  ];

  const filterVisible = (items: FieldItem[]) =>
    items.filter((item) => {
      if (!item.value || !item.value.trim()) return false;
      if (item.key && visibility[item.key] === false) return false;
      return true;
    });

  const visiblePersonal = filterVisible(personalItems);
  const visibleFamily = filterVisible(familyItems);
  const visibleContact = filterVisible(contactItems);

  const renderSectionTitle = (title: string, forceCentered = false) => {
    const centered = forceCentered || layout === 'centered' || layout === 'circle-avatar-center' || sectionStyle === 'cursive-center' || sectionStyle === 'ornamental-divider';

    if (sectionStyle === 'ornamental-divider') {
      return (
        <div style={{ marginBottom: '12px' }}>
          <div
            style={{
              fontSize: '15px',
              fontWeight: 700,
              fontFamily: fonts.heading,
              color: colors.primary,
              letterSpacing: '2px',
              textTransform: 'uppercase',
              textAlign: centered ? 'center' : 'left',
            }}
          >
            {title}
          </div>
          <OrnamentalDivider primary={colors.primary} accent={accent} />
        </div>
      );
    }

    if (sectionStyle === 'cursive-center') {
      return (
        <div style={{ textAlign: 'center', marginBottom: '12px' }}>
          <div
            style={{
              fontSize: '19px',
              fontWeight: 700,
              fontFamily: fonts.heading,
              color: colors.primary,
              letterSpacing: '1px',
            }}
          >
            ~ {title} ~
          </div>
          <div
            style={{
              width: '80px',
              height: '2px',
              backgroundColor: accent,
              margin: '4px auto 0 auto',
              opacity: 0.6,
            }}
          />
        </div>
      );
    }

    if (sectionStyle === 'ribbon' || sectionStyle === 'gold-accent' || sectionStyle === 'background') {
      return (
        <div style={{ marginBottom: '12px', textAlign: centered ? 'center' : 'left' }}>
          <span
            style={{
              display: 'inline-block',
              fontSize: '12.5px',
              fontWeight: 700,
              fontFamily: fonts.heading,
              backgroundColor: colors.primary,
              color: colors.headerText || '#ffffff',
              padding: '5px 18px',
              borderRadius: sectionStyle === 'gold-accent' ? '999px' : '4px',
              letterSpacing: '1.8px',
              textTransform: 'uppercase',
              border: `1px solid ${accent}`,
            }}
          >
            {title}
          </span>
        </div>
      );
    }

    if (sectionStyle === 'boxed') {
      return (
        <div
          style={{
            fontSize: '13.5px',
            fontWeight: 700,
            fontFamily: fonts.heading,
            backgroundColor: colors.secondary,
            color: colors.primary,
            padding: '6px 14px',
            marginBottom: '12px',
            borderRadius: '4px',
            borderLeft: `4px solid ${accent}`,
            letterSpacing: '1.2px',
            textTransform: 'uppercase',
          }}
        >
          {title}
        </div>
      );
    }

    // simple / underlined
    return (
      <div
        style={{
          fontSize: '14px',
          fontWeight: 700,
          fontFamily: fonts.heading,
          color: colors.primary,
          marginBottom: '10px',
          borderBottom: `1.5px solid ${accent}`,
          paddingBottom: '4px',
          textTransform: 'uppercase',
          letterSpacing: '1.5px',
          textAlign: centered ? 'center' : 'left',
        }}
      >
        {title}
      </div>
    );
  };

  const renderHeaderBanner = () => {
    const titleText =
      data.biodataTitle && visibility.biodataTitle !== false
        ? data.biodataTitle
        : t.template.biodata;

    if (headerStyle === 'royal-banner' || headerStyle === 'center-title-maroon') {
      return (
        <div
          style={{
            textAlign: 'center',
            backgroundColor: colors.headerBg || colors.primary,
            color: colors.headerText || '#ffffff',
            padding: '10px 20px',
            borderRadius: headerStyle === 'center-title-maroon' ? '2px' : '6px',
            border: `1.5px solid ${accent}`,
            marginBottom: '18px',
            boxShadow: isDarkTheme ? 'none' : `0 4px 14px ${colors.primary}26`,
          }}
        >
          <h1
            style={{
              fontSize: '22px',
              fontWeight: 700,
              fontFamily: fonts.heading,
              margin: 0,
              textTransform: 'uppercase',
              letterSpacing: '4px',
            }}
          >
            {titleText}
          </h1>
        </div>
      );
    }

    if (headerStyle === 'sacred-header') {
      return (
        <div style={{ textAlign: 'center', marginBottom: '16px' }}>
          <div
            style={{
              display: 'inline-block',
              padding: '6px 28px',
              borderTop: `1.5px solid ${accent}`,
              borderBottom: `1.5px solid ${accent}`,
            }}
          >
            <h1
              style={{
                fontSize: '23px',
                fontWeight: 700,
                fontFamily: fonts.heading,
                color: colors.primary,
                margin: 0,
                textTransform: 'uppercase',
                letterSpacing: '3.5px',
              }}
            >
              {titleText}
            </h1>
          </div>
        </div>
      );
    }

    if (headerStyle === 'boxed' || headerStyle === 'centered-box') {
      return (
        <div
          style={{
            textAlign: 'center',
            backgroundColor: colors.secondary,
            border: `1.5px solid ${accent}`,
            padding: '8px 18px',
            borderRadius: '4px',
            marginBottom: '18px',
          }}
        >
          <h1
            style={{
              fontSize: '22px',
              fontWeight: 700,
              fontFamily: fonts.heading,
              color: colors.primary,
              margin: 0,
              textTransform: 'uppercase',
              letterSpacing: '3px',
            }}
          >
            {titleText}
          </h1>
        </div>
      );
    }

    return (
      <div
        style={{
          textAlign: layout === 'minimal' ? 'left' : 'center',
          paddingBottom: '8px',
          marginBottom: '18px',
          borderBottom: `2px solid ${colors.primary}`,
        }}
      >
        <h1
          style={{
            fontSize: layout === 'minimal' ? '20px' : '24px',
            fontWeight: 700,
            fontFamily: fonts.heading,
            color: colors.primary,
            margin: 0,
            textTransform: 'uppercase',
            letterSpacing: '3px',
          }}
        >
          {titleText}
        </h1>
      </div>
    );
  };

  const renderKeyValueRows = (items: FieldItem[], twoColumn = false) => {
    if (items.length === 0) return null;

    if (twoColumn) {
      return (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            columnGap: '22px',
            rowGap: '6px',
          }}
        >
          {items.map((item, idx) => (
            <div
              key={`${item.label}-${idx}`}
              style={{
                display: 'flex',
                alignItems: 'baseline',
                fontSize: '12.8px',
                lineHeight: 1.45,
                paddingBottom: '4px',
                borderBottom: `1px dashed ${accent}33`,
              }}
            >
              <span
                style={{
                  width: '42%',
                  flexShrink: 0,
                  fontWeight: 700,
                  color: colors.primary,
                  paddingRight: '6px',
                }}
              >
                {item.label}
              </span>
              <span style={{ color: muted, paddingRight: '6px', fontWeight: 600 }}>:</span>
              <span style={{ flex: 1, fontWeight: 500, color: colors.text, wordBreak: 'break-word' }}>
                {item.value}
              </span>
            </div>
          ))}
        </div>
      );
    }

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
        {items.map((item, idx) => (
          <div
            key={`${item.label}-${idx}`}
            style={{
              display: 'flex',
              alignItems: 'baseline',
              fontSize: '13.2px',
              lineHeight: 1.48,
            }}
          >
            <span
              style={{
                width: '35%',
                flexShrink: 0,
                fontWeight: 700,
                color: colors.primary,
              }}
            >
              {item.label}
            </span>
            <span style={{ width: '16px', flexShrink: 0, fontWeight: 700, color: accent }}>:</span>
            <span style={{ flex: 1, fontWeight: 500, color: colors.text, wordBreak: 'break-word' }}>
              {item.value}
            </span>
          </div>
        ))}
      </div>
    );
  };

  const renderSacredInvocation = () => (
    <>
      <SacredMotif symbol={symbol} primary={colors.primary} accent={accent} />
      {data.godName && visibility.godName !== false && (
        <div
          style={{
            textAlign: 'center',
            marginBottom: '10px',
            fontWeight: 700,
            fontSize: '12.5px',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            color: colors.primary,
            fontFamily: fonts.heading,
          }}
        >
          {data.godName}
        </div>
      )}
    </>
  );

  return (
    <div id={id} style={containerStyle}>
      {/* Background texture */}
      <PaperPatternLayer pattern={paperPattern} primary={colors.primary} accent={accent} />

      {/* Outer decorative borders */}
      <BorderLayer
        borderStyle={borderStyle}
        primary={colors.primary}
        accent={accent}
        secondary={colors.secondary}
      />

      {/* Preview Watermark Overlay (subtle & tiled so user can still read everything clearly) */}
      {watermark && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-around',
            pointerEvents: 'none',
            zIndex: 40,
            overflow: 'hidden',
          }}
        >
          {[0, 1, 2].map((row) => (
            <div
              key={row}
              style={{
                transform: 'rotate(-28deg)',
                fontSize: '34px',
                fontWeight: 800,
                letterSpacing: '6px',
                textTransform: 'uppercase',
                color: isDarkTheme ? 'rgba(255,255,255,0.12)' : 'rgba(120, 40, 20, 0.10)',
                border: `2px dashed ${isDarkTheme ? 'rgba(255,255,255,0.16)' : 'rgba(120, 40, 20, 0.14)'}`,
                padding: '8px 28px',
                whiteSpace: 'nowrap',
              }}
            >
              PREVIEW • UNLOCK TO DOWNLOAD
            </div>
          ))}
        </div>
      )}

      {/* Main Content Layer */}
      <div style={{ position: 'relative', zIndex: 5, padding: '8px 10px' }}>
        {/* LAYOUT 1: MODERN SIDEBAR (Executive two-tone split) */}
        {layout === 'modern-sidebar' && (
          <div>
            {renderSacredInvocation()}
            {renderHeaderBanner()}

            <div style={{ display: 'flex', gap: '24px', alignItems: 'stretch' }}>
              {/* Left Sidebar */}
              <div
                style={{
                  width: '248px',
                  flexShrink: 0,
                  backgroundColor: colors.secondary,
                  border: `1px solid ${accent}55`,
                  borderRadius: '10px',
                  padding: '20px 16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '18px',
                }}
              >
                <div style={{ textAlign: 'center' }}>{renderPhoto('md')}</div>

                <div style={{ textAlign: 'center', borderBottom: `1px solid ${accent}44`, paddingBottom: '12px' }}>
                  <h2
                    style={{
                      fontSize: '20px',
                      fontWeight: 700,
                      fontFamily: fonts.heading,
                      color: colors.primary,
                      margin: '0 0 4px 0',
                      lineHeight: 1.25,
                    }}
                  >
                    {data.name || 'Candidate Name'}
                  </h2>
                  {data.occupation && visibility.occupation !== false && (
                    <p style={{ fontSize: '12px', fontWeight: 600, color: colors.text, margin: '2px 0' }}>
                      {data.occupation}
                    </p>
                  )}
                  {data.placeOfBirth && visibility.placeOfBirth !== false && (
                    <p style={{ fontSize: '11.5px', color: muted, margin: '2px 0 0 0' }}>
                      {data.placeOfBirth}
                    </p>
                  )}
                </div>

                {/* Quick Snapshot */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12px' }}>
                  {data.dateOfBirth && visibility.dateOfBirth !== false && (
                    <div>
                      <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1px', color: accent, fontWeight: 700 }}>
                        {t.form.dob}
                      </div>
                      <div style={{ fontWeight: 600, color: colors.text }}>{data.dateOfBirth}</div>
                    </div>
                  )}
                  {data.height && visibility.height !== false && (
                    <div>
                      <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1px', color: accent, fontWeight: 700 }}>
                        {t.form.height}
                      </div>
                      <div style={{ fontWeight: 600, color: colors.text }}>{data.height}</div>
                    </div>
                  )}
                  {data.education && visibility.education !== false && (
                    <div>
                      <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1px', color: accent, fontWeight: 700 }}>
                        {t.form.education}
                      </div>
                      <div style={{ fontWeight: 600, color: colors.text }}>{data.education}</div>
                    </div>
                  )}
                </div>

                {/* Contact in Sidebar */}
                {visibleContact.length > 0 && (
                  <div style={{ borderTop: `1px solid ${accent}44`, paddingTop: '12px' }}>
                    <div
                      style={{
                        fontSize: '11.5px',
                        fontWeight: 700,
                        fontFamily: fonts.heading,
                        color: colors.primary,
                        letterSpacing: '1.5px',
                        textTransform: 'uppercase',
                        marginBottom: '8px',
                      }}
                    >
                      {t.form.contact}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', fontSize: '12px' }}>
                      {visibleContact.map((item, idx) => (
                        <div key={idx}>
                          <div style={{ fontSize: '10px', color: accent, fontWeight: 700 }}>{item.label}</div>
                          <div style={{ color: colors.text, fontWeight: 500, wordBreak: 'break-word' }}>{item.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Content Column */}
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {visiblePersonal.length > 0 && (
                  <div>
                    {renderSectionTitle(t.form.basicInfo)}
                    {renderKeyValueRows(visiblePersonal)}
                  </div>
                )}
                {visibleFamily.length > 0 && (
                  <div>
                    {renderSectionTitle(t.form.family)}
                    {renderKeyValueRows(visibleFamily)}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* LAYOUT 2: ROYAL GRID (Luxury 2-column heritage layout) */}
        {layout === 'royal-grid' && (
          <div>
            {renderSacredInvocation()}
            {renderHeaderBanner()}

            {/* Hero Spotlight Row */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '24px',
                backgroundColor: `${colors.secondary}`,
                border: `1px solid ${accent}66`,
                borderRadius: '8px',
                padding: '16px 20px',
                marginBottom: '20px',
              }}
            >
              {renderPhoto('md')}
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                    color: accent,
                    marginBottom: '4px',
                  }}
                >
                  Profile Overview
                </div>
                <h2
                  style={{
                    fontSize: '26px',
                    fontWeight: 700,
                    fontFamily: fonts.heading,
                    color: colors.primary,
                    margin: '0 0 6px 0',
                    lineHeight: 1.2,
                  }}
                >
                  {data.name || 'Candidate Name'}
                </h2>
                {data.occupation && visibility.occupation !== false && (
                  <p style={{ fontSize: '13.5px', fontWeight: 600, color: colors.text, margin: '0 0 4px 0' }}>
                    {data.occupation}
                  </p>
                )}
                {data.education && visibility.education !== false && (
                  <p style={{ fontSize: '12.5px', color: muted, margin: '0 0 8px 0' }}>
                    {data.education}
                  </p>
                )}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '6px' }}>
                  {data.dateOfBirth && visibility.dateOfBirth !== false && (
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 600,
                        color: colors.primary,
                        backgroundColor: colors.background,
                        border: `1px solid ${accent}66`,
                        padding: '3px 10px',
                        borderRadius: '999px',
                      }}
                    >
                      DOB: {data.dateOfBirth}
                    </span>
                  )}
                  {data.height && visibility.height !== false && (
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 600,
                        color: colors.primary,
                        backgroundColor: colors.background,
                        border: `1px solid ${accent}66`,
                        padding: '3px 10px',
                        borderRadius: '999px',
                      }}
                    >
                      Height: {data.height}
                    </span>
                  )}
                  {data.placeOfBirth && visibility.placeOfBirth !== false && (
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 600,
                        color: colors.primary,
                        backgroundColor: colors.background,
                        border: `1px solid ${accent}66`,
                        padding: '3px 10px',
                        borderRadius: '999px',
                      }}
                    >
                      {data.placeOfBirth}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {visiblePersonal.length > 0 && (
                <div>
                  {renderSectionTitle(t.form.basicInfo, true)}
                  {renderKeyValueRows(visiblePersonal, true)}
                </div>
              )}

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                {visibleFamily.length > 0 && (
                  <div
                    style={{
                      backgroundColor: `${colors.secondary}99`,
                      border: `1px solid ${accent}44`,
                      borderRadius: '6px',
                      padding: '12px 14px',
                    }}
                  >
                    {renderSectionTitle(t.form.family)}
                    {renderKeyValueRows(visibleFamily)}
                  </div>
                )}
                {visibleContact.length > 0 && (
                  <div
                    style={{
                      backgroundColor: `${colors.secondary}99`,
                      border: `1px solid ${accent}44`,
                      borderRadius: '6px',
                      padding: '12px 14px',
                    }}
                  >
                    {renderSectionTitle(t.form.contact)}
                    {renderKeyValueRows(visibleContact)}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* LAYOUT 3: CIRCLE AVATAR CENTER & CENTERED INVITATION */}
        {(layout === 'circle-avatar-center' || layout === 'centered') && (
          <div>
            {renderSacredInvocation()}
            {layout === 'centered' && renderHeaderBanner()}

            <div style={{ textAlign: 'center', margin: '8px 0 18px 0' }}>
              {renderPhoto('lg')}
              <h1
                style={{
                  fontSize: '28px',
                  fontWeight: 700,
                  color: colors.primary,
                  fontFamily: fonts.heading,
                  letterSpacing: '1px',
                  margin: '12px 0 4px 0',
                }}
              >
                {data.name || 'Candidate Name'}
              </h1>
              {(data.occupation || data.education) && (
                <p style={{ fontSize: '13px', color: muted, fontWeight: 500, margin: 0 }}>
                  {[
                    visibility.occupation !== false ? data.occupation : '',
                    visibility.education !== false ? data.education : '',
                  ]
                    .filter(Boolean)
                    .join('  •  ')}
                </p>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: '640px', margin: '0 auto' }}>
              {visiblePersonal.length > 0 && (
                <div>
                  {renderSectionTitle(t.form.basicInfo, true)}
                  {renderKeyValueRows(visiblePersonal, visiblePersonal.length > 10)}
                </div>
              )}
              {visibleFamily.length > 0 && (
                <div>
                  {renderSectionTitle(t.form.family, true)}
                  {renderKeyValueRows(visibleFamily)}
                </div>
              )}
              {visibleContact.length > 0 && (
                <div>
                  {renderSectionTitle(t.form.contact, true)}
                  {renderKeyValueRows(visibleContact)}
                </div>
              )}
            </div>
          </div>
        )}

        {/* LAYOUT 4: MINIMAL & CLASSIC */}
        {(layout === 'classic' || layout === 'minimal') && (
          <div>
            {layout === 'classic' && renderSacredInvocation()}
            {renderHeaderBanner()}

            {/* Header Hero: Photo + Name */}
            <div
              style={{
                display: 'flex',
                flexDirection: layout === 'minimal' ? 'row-reverse' : 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '24px',
                marginBottom: '22px',
                paddingBottom: '16px',
                borderBottom: `1px solid ${accent}44`,
              }}
            >
              {renderPhoto('md')}

              <div style={{ flex: 1 }}>
                <h2
                  style={{
                    fontSize: layout === 'minimal' ? '28px' : '25px',
                    fontWeight: 700,
                    color: colors.primary,
                    fontFamily: fonts.heading,
                    margin: '0 0 6px 0',
                    lineHeight: 1.2,
                  }}
                >
                  {data.name || 'Candidate Name'}
                </h2>
                {data.occupation && visibility.occupation !== false && (
                  <p style={{ fontSize: '14px', color: colors.text, fontWeight: 600, margin: '0 0 3px 0' }}>
                    {data.occupation}
                  </p>
                )}
                {data.education && visibility.education !== false && (
                  <p style={{ fontSize: '13px', color: muted, margin: 0 }}>{data.education}</p>
                )}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {visiblePersonal.length > 0 && (
                <div>
                  {renderSectionTitle(t.form.basicInfo)}
                  {renderKeyValueRows(visiblePersonal, layout === 'minimal' && visiblePersonal.length > 8)}
                </div>
              )}
              {visibleFamily.length > 0 && (
                <div>
                  {renderSectionTitle(t.form.family)}
                  {renderKeyValueRows(visibleFamily)}
                </div>
              )}
              {visibleContact.length > 0 && (
                <div>
                  {renderSectionTitle(t.form.contact)}
                  {renderKeyValueRows(visibleContact)}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
