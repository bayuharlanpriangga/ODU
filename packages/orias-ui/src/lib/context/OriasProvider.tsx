import {
  createContext,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import type { OriasAvatarFrameId } from '../catalogs/Skins/avatarFrames';

export type OriasScaleSize = 'sm' | 'md' | 'lg';
export type OriasGlobalSize = OriasScaleSize | 'auto';

export interface OriasConfigValue {
  /** Global default component size (`'sm'` default, or `'auto'` for mobile-first responsive sizing) */
  defaultSize: OriasGlobalSize;
  /** Breakpoint width in px below which `'auto'` resolves to `'sm'` (default `640`) */
  mobileBreakpoint: number;
  /** Currently equipped user Chat Bubble Skin applied across chat surfaces like OriasAiChatBubble */
  chatBubbleSkin: OriasAvatarFrameId | 'none';
}

const DEFAULT_ORIAS_CONFIG: OriasConfigValue = {
  defaultSize: 'sm',
  mobileBreakpoint: 640,
  chatBubbleSkin: 'none',
};

const OriasConfigContext = createContext<OriasConfigValue>(DEFAULT_ORIAS_CONFIG);

export interface OriasProviderProps {
  /** Global default size for all Orias components (default `'sm'`; use `'auto'` to scale `'sm'` on mobile and `'md'` on desktop) */
  defaultSize?: OriasGlobalSize;
  /** Viewport width threshold in pixels for `'auto'` mode (default `640`) */
  mobileBreakpoint?: number;
  /** Currently equipped user Chat Bubble Skin inherited automatically by OriasAiChatBubble */
  chatBubbleSkin?: OriasAvatarFrameId | 'none';
  children: ReactNode;
}

/**
 * OriasProvider — Optional Global Size, Responsive Density & Equipped Cosmetic Skin Provider
 * Wrap your app to switch all Orias components between `'sm'`, `'md'`, `'lg'`, or `'auto'` (device-aware),
 * and share the user's equipped `chatBubbleSkin` seamlessly across chat components.
 */
export function OriasProvider({
  defaultSize = 'sm',
  mobileBreakpoint = 640,
  chatBubbleSkin = 'none',
  children,
}: OriasProviderProps) {
  const value = useMemo<OriasConfigValue>(
    () => ({ defaultSize, mobileBreakpoint, chatBubbleSkin }),
    [defaultSize, mobileBreakpoint, chatBubbleSkin]
  );

  return (
    <OriasConfigContext.Provider value={value}>
      {children}
    </OriasConfigContext.Provider>
  );
}

/** Read the active OriasProvider configuration */
export function useOriasConfig(): OriasConfigValue {
  return useContext(OriasConfigContext);
}

/** Resolve the effective Chat Bubble Skin (explicit local prop overrides OriasProvider's equipped skin) */
export function useOriasChatBubbleSkin(
  localSkin?: OriasAvatarFrameId | 'none'
): OriasAvatarFrameId | 'none' {
  const { chatBubbleSkin } = useOriasConfig();
  return localSkin !== undefined ? localSkin : chatBubbleSkin;
}

// ---------------------------------------------------------------------------
// Shared Singleton Breakpoint Store (1 matchMedia listener per breakpoint for
// the entire app instead of 200+ duplicate listeners on every Orias component!)
// ---------------------------------------------------------------------------

interface BreakpointStore {
  matches: boolean;
  listeners: Set<() => void>;
}

const breakpointStores = new Map<number, BreakpointStore>();

function getBreakpointStore(breakpoint: number): BreakpointStore {
  let store = breakpointStores.get(breakpoint);
  if (store) return store;

  const initialMatches =
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia(`(max-width: ${breakpoint - 1}px)`).matches
      : typeof window !== 'undefined'
        ? window.innerWidth < breakpoint
        : false;

  store = { matches: initialMatches, listeners: new Set() };
  breakpointStores.set(breakpoint, store);

  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    const mq = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);
    const onChange = (e: MediaQueryListEvent) => {
      const target = breakpointStores.get(breakpoint);
      if (!target || target.matches === e.matches) return;
      target.matches = e.matches;
      for (const listener of target.listeners) listener();
    };
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onChange);
    }
  }

  return store;
}

const NOOP_UNSUBSCRIBE = () => {};
const SERVER_FALSE = () => false;

/** Reactive media-query hook backed by a single shared listener per breakpoint (SSR-safe) */
export function useIsMobileViewport(breakpoint = 640, enabled = true): boolean {
  const subscribe = useMemo(() => {
    if (!enabled) return () => NOOP_UNSUBSCRIBE;
    return (onStoreChange: () => void) => {
      const store = getBreakpointStore(breakpoint);
      store.listeners.add(onStoreChange);
      return () => {
        store.listeners.delete(onStoreChange);
      };
    };
  }, [breakpoint, enabled]);

  const getSnapshot = useMemo(() => {
    if (!enabled) return SERVER_FALSE;
    return () => getBreakpointStore(breakpoint).matches;
  }, [breakpoint, enabled]);

  return useSyncExternalStore(subscribe, getSnapshot, SERVER_FALSE);
}

/**
 * Resolves a component's effective `'sm' | 'md' | 'lg'` size:
 * 1. Explicit `localSize` prop wins (if `'auto'`, adapts `'sm'` on mobile / `'md'` on desktop)
 * 2. Falls back to `OriasProvider`'s `defaultSize` (default `'sm'`)
 * When size is fixed (`'sm' | 'md' | 'lg'`), registers ZERO listeners & triggers ZERO resize re-renders.
 */
export function useOriasSize(localSize?: OriasGlobalSize): OriasScaleSize {
  const { defaultSize, mobileBreakpoint } = useOriasConfig();
  const target = localSize ?? defaultSize;
  const needsAuto = target === 'auto';
  const isMobile = useIsMobileViewport(mobileBreakpoint, needsAuto);

  if (needsAuto) {
    return isMobile ? 'sm' : 'md';
  }
  return target;
}
