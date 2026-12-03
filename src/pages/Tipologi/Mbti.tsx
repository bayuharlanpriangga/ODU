import type { ComponentType } from 'react';
import type { OriasMbtiCode } from '@orias/ui';
import {
  MbtiCharacterView,
  type MbtiTypeComponentProps,
} from './MbtiCharacterSpotlight';

export function Intj(props: MbtiTypeComponentProps) {
  return <MbtiCharacterView code="INTJ" {...props} />;
}

export function Intp(props: MbtiTypeComponentProps) {
  return <MbtiCharacterView code="INTP" {...props} />;
}

export function Entj(props: MbtiTypeComponentProps) {
  return <MbtiCharacterView code="ENTJ" {...props} />;
}

export function Entp(props: MbtiTypeComponentProps) {
  return <MbtiCharacterView code="ENTP" {...props} />;
}

export function Infj(props: MbtiTypeComponentProps) {
  return <MbtiCharacterView code="INFJ" {...props} />;
}

export function Infp(props: MbtiTypeComponentProps) {
  return <MbtiCharacterView code="INFP" {...props} />;
}

export function Enfj(props: MbtiTypeComponentProps) {
  return <MbtiCharacterView code="ENFJ" {...props} />;
}

export function Enfp(props: MbtiTypeComponentProps) {
  return <MbtiCharacterView code="ENFP" {...props} />;
}

export function Istj(props: MbtiTypeComponentProps) {
  return <MbtiCharacterView code="ISTJ" {...props} />;
}

export function Isfj(props: MbtiTypeComponentProps) {
  return <MbtiCharacterView code="ISFJ" {...props} />;
}

export function Estj(props: MbtiTypeComponentProps) {
  return <MbtiCharacterView code="ESTJ" {...props} />;
}

export function Esfj(props: MbtiTypeComponentProps) {
  return <MbtiCharacterView code="ESFJ" {...props} />;
}

export function Istp(props: MbtiTypeComponentProps) {
  return <MbtiCharacterView code="ISTP" {...props} />;
}

export function Isfp(props: MbtiTypeComponentProps) {
  return <MbtiCharacterView code="ISFP" {...props} />;
}

export function Estp(props: MbtiTypeComponentProps) {
  return <MbtiCharacterView code="ESTP" {...props} />;
}

export function Esfp(props: MbtiTypeComponentProps) {
  return <MbtiCharacterView code="ESFP" {...props} />;
}

export const MBTI_COMPONENT_REGISTRY: Record<
  OriasMbtiCode,
  ComponentType<MbtiTypeComponentProps>
> = {
  INTJ: Intj,
  INTP: Intp,
  ENTJ: Entj,
  ENTP: Entp,
  INFJ: Infj,
  INFP: Infp,
  ENFJ: Enfj,
  ENFP: Enfp,
  ISTJ: Istj,
  ISFJ: Isfj,
  ESTJ: Estj,
  ESFJ: Esfj,
  ISTP: Istp,
  ISFP: Isfp,
  ESTP: Estp,
  ESFP: Esfp,
};
