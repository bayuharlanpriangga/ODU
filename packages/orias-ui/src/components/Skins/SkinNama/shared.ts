export interface NameplateSpec {
  plateBg: string;
  rimGradient: string;
  innerBorder: string;
  auraGradient: string;
  shadow: string;
  textGradient: string;
  textGlow: string;
  sheenColor: string;
  sparkColorA: string;
  sparkColorB: string;
  animClass: string;
  dark: boolean;
  shape: 'pill' | 'bevel' | 'crest' | 'pixel';
  mono?: boolean;
  invertText?: boolean;
}

export interface NameStyleArtProps {
  animated: boolean;
  scaleClass: string;
}

export interface NameArtProps {
  skin: string;
  animated: boolean;
  scaleClass: string;
}
