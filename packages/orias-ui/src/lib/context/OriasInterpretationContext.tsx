import {
  createContext,
  useContext,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
} from 'react';
import type {
  OriasInterpretationItem,
  OriasInterpretationPoint,
} from '../utils/Modals/interpretation';

export interface OriasInterpretationContextValue {
  inspecting: boolean;
  setInspecting: (next: boolean) => void;
  toggleInspect: () => void;
  activeItem: OriasInterpretationItem | null;
  isModalOpen: boolean;
  closeModal: () => void;
  /** Fires the energy bolt from the crystal ball button to `origin` and opens the modal */
  inspect: (
    item: OriasInterpretationItem,
    origin?: HTMLElement | OriasInterpretationPoint | null
  ) => void;
  /** Returns accessible click/keyboard/highlight props for any inspectable element */
  getTargetProps: (item: OriasInterpretationItem) => {
    'data-orias-inspectable': 'true';
    'data-orias-inspect-id': string;
    tabIndex: number | undefined;
    role: string | undefined;
    onClick: (event: ReactMouseEvent<HTMLElement>) => void;
    onKeyDown: (event: ReactKeyboardEvent<HTMLElement>) => void;
  };
  registerLanternEl: (el: HTMLElement | null) => void;
}

export const OriasInterpretationContext =
  createContext<OriasInterpretationContextValue | null>(null);

export function useOptionalOriasInterpretation() {
  return useContext(OriasInterpretationContext);
}

export function useOriasInterpretation(): OriasInterpretationContextValue {
  const ctx = useContext(OriasInterpretationContext);
  if (!ctx) {
    throw new Error('useOriasInterpretation must be used inside <OriasInterpretationProvider>.');
  }
  return ctx;
}
