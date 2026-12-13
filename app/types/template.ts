export type TemplateColorTheme = {
  primary: string;
  secondary: string;
  text: string;
  background: string;
  accent: string;
  border: string;
  headerBg?: string;
  headerText?: string;
  muted?: string;
};

export type TemplateFont = {
  heading: string;
  body: string;
};

export type TemplateLayout =
  | 'classic'
  | 'modern-sidebar'
  | 'centered'
  | 'minimal'
  | 'royal-grid'
  | 'circle-avatar-center';

export type TemplateBorderStyle =
  | 'none'
  | 'simple'
  | 'double'
  | 'decorated'
  | 'ornate-gold'
  | 'royal-vintage'
  | 'mandala'
  | 'gold-filigree-corners'
  | 'floral-corners'
  | 'editorial-frame';

export type TemplateHeaderStyle =
  | 'simple'
  | 'boxed'
  | 'underlined'
  | 'centered-box'
  | 'royal-banner'
  | 'sacred-header'
  | 'center-title-maroon';

export type TemplateSectionStyle =
  | 'simple'
  | 'boxed'
  | 'underlined'
  | 'background'
  | 'ribbon'
  | 'gold-accent'
  | 'cursive-center'
  | 'ornamental-divider';

export type TemplateSymbol =
  | 'ganesha'
  | 'om'
  | 'swastik'
  | 'radha-krishna'
  | 'lotus'
  | 'islamic-crescent'
  | 'khanda'
  | 'none';

export type PhotoShape = 'rounded' | 'circle' | 'arch' | 'oval';

export type PaperPattern = 'none' | 'parchment' | 'damask' | 'dots' | 'grid' | 'mandala-wash';

export type TemplateConfig = {
  id: number;
  name: string;
  layout: TemplateLayout;
  colors: TemplateColorTheme;
  fonts: TemplateFont;
  borderStyle: TemplateBorderStyle;
  headerStyle: TemplateHeaderStyle;
  sectionStyle: TemplateSectionStyle;
  symbol?: TemplateSymbol;
  photoShape?: PhotoShape;
  paperPattern?: PaperPattern;
  showPhoto: boolean;
  watermark?: string;
};
