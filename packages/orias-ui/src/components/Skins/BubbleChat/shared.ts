export interface BubbleThemeSpec {
  surfaceBg: string;
  rimGradient: string;
  innerBorder: string;
  auraGradient: string;
  text: string;
  metaText: string;
  shadow: string;
  dark: boolean;
  sheenColor: string;
  sparkA: string;
  sparkB: string;
  dashedInner?: boolean;
  pixel?: boolean;
  invertText?: boolean;
}

export interface BubbleStyleArtProps {
  animated: boolean;
}

export interface BubbleArtProps {
  skin: string;
  animated: boolean;
}
