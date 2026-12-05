import type { OriasMbtiCode } from '../../catalogs/Typology/typology';

export const ORIAS_MBTI_VECTOR_CODES = [
  'INTJ',
  'INTP',
  'ENTJ',
  'ENTP',
  'INFJ',
  'INFP',
  'ENFJ',
  'ENFP',
  'ISTJ',
  'ISFJ',
  'ESTJ',
  'ESFJ',
  'ISTP',
  'ISFP',
  'ESTP',
  'ESFP',
] as const satisfies readonly OriasMbtiCode[];

export type OriasMbtiVectorCode = (typeof ORIAS_MBTI_VECTOR_CODES)[number];

export type OriasMbtiStageSurface = 'light' | 'prism';

const VECTOR_CODE_SET = new Set<string>(ORIAS_MBTI_VECTOR_CODES);

export function hasMbtiVectorArt(
  code: OriasMbtiCode
): code is OriasMbtiVectorCode {
  return VECTOR_CODE_SET.has(code);
}

export function sanitizeSvgUid(rawId: string): string {
  return rawId.replace(/[^a-zA-Z0-9_-]/g, '');
}

export function computeTiltAngles(
  normX: number,
  normY: number,
  maxDeg = 7
): { rotateX: number; rotateY: number } {
  const clampedX = Math.max(-1, Math.min(1, normX));
  const clampedY = Math.max(-1, Math.min(1, normY));
  const rotateX = Number((-clampedY * maxDeg).toFixed(2)) || 0;
  const rotateY = Number((clampedX * maxDeg).toFixed(2)) || 0;
  return { rotateX, rotateY };
}

export function getMbtiArtworkJsxSnippet(
  code: OriasMbtiCode,
  options?: { surface?: OriasMbtiStageSurface; interactive?: boolean }
): string {
  const surface = options?.surface ?? 'light';
  const interactive = options?.interactive ?? true;
  const props: string[] = [`type="${code}"`];
  if (surface !== 'light') {
    props.push(`surface="${surface}"`);
  }
  if (!interactive) {
    props.push('interactive={false}');
  }
  return `<OriasMbtiStage ${props.join(' ')} />`;
}
