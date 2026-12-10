import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import type {
  OriasCursorSkinSelection,
  OriasCursorSkinStyle,
} from '../../../../lib/utils/Effect/clickEffect';
import { ArchmageWandSkin } from './ArchmageWand';
import { AstralKeySkin } from './AstralKey';
import { CrescentBroomSkin } from './CrescentBroom';
import { PrismArrowSkin } from './PrismArrow';
import { StarlightQuillSkin } from './StarlightQuill';
import { WitchPawSkin } from './WitchPaw';
import type { CursorSkinStyleModule } from './shared';

export interface OriasCursorSkinProps {
  /** Which of the 6 handcrafted Archmage cursor skins to render (or `'none'`) */
  variant?: OriasCursorSkinSelection;
  /** `'window'` replaces the site-wide cursor; `'container'` scopes it to a playground box */
  scope?: 'window' | 'container';
  /** Pointer visual scale multiplier (default `1`) */
  scale?: number;
  /** Enable or temporarily disable (default `true`) */
  enabled?: boolean;
  children?: ReactNode;
  className?: string;
  testId?: string;
}

export const CURSOR_SKIN_MODULES: Record<OriasCursorSkinStyle, CursorSkinStyleModule> = {
  'archmage-wand': ArchmageWandSkin,
  'prism-arrow': PrismArrowSkin,
  'starlight-quill': StarlightQuillSkin,
  'astral-key': AstralKeySkin,
  'crescent-broom': CrescentBroomSkin,
  'witch-paw': WitchPawSkin,
};

const INTERACTIVE_SELECTOR =
  'a, button, input, select, textarea, label, [role="button"], [role="tab"], [role="menuitem"], [role="slider"], [draggable="true"], [data-interactive="true"]';

/**
 * Checks whether `(clientX, clientY)` sits over the native OS scrollbar gutter of either
 * the outer viewport OR any inner scrollable ancestor (sidebar, modal body, table, etc.).
 */
function isOverAnyScrollbar(clientX: number, clientY: number, target: EventTarget | null): boolean {
  const docEl = document.documentElement;
  if (
    clientX >= docEl.clientWidth - 2 ||
    clientY >= docEl.clientHeight - 2 ||
    clientX < 0 ||
    clientY < 0
  ) {
    return true;
  }

  let node = target instanceof HTMLElement ? target : null;
  while (node && node !== document.body && node !== docEl) {
    const hasVScroll = node.offsetWidth - node.clientWidth >= 4;
    const hasHScroll = node.offsetHeight - node.clientHeight >= 4;
    if (hasVScroll || hasHScroll) {
      const rect = node.getBoundingClientRect();
      if (hasVScroll && clientX >= rect.left + node.clientWidth - 2 && clientX <= rect.right + 2) {
        return true;
      }
      if (hasHScroll && clientY >= rect.top + node.clientHeight - 2 && clientY <= rect.bottom + 2) {
        return true;
      }
    }
    node = node.parentElement;
  }
  return false;
}

/**
 * OriasCursorSkin — Ultra-Low-Latency 60fps Interactive Archmage Cursor Engine (6 Styles)
 * Features full shape-shifting hover morphs, signature click spell bursts, live drag
 * gestures, seamless OS scrollbar handoff (window + inner scrollbars), and auto touch disable.
 */
export function OriasCursorSkin({
  variant = 'archmage-wand',
  scope = 'window',
  scale = 1,
  enabled = true,
  children,
  className = '',
  testId = `orias-cursor-skin-${variant}`,
}: OriasCursorSkinProps) {
  const [finePointer, setFinePointer] = useState(true);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [dragTilt, setDragTilt] = useState(0);
  const [clickBurst, setClickBurst] = useState(0);

  const cursorElRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pressedRef = useRef(false);
  const downOriginRef = useRef<{ x: number; y: number } | null>(null);
  const lastPosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const lastMoveTsRef = useRef(0);
  const tiltTimerRef = useRef<number | null>(null);

  const active = enabled && variant !== 'none' && finePointer;
  const mod = variant !== 'none' ? CURSOR_SKIN_MODULES[variant] : null;
  const hotX = mod ? mod.hotspotX * scale : 0;
  const hotY = mod ? mod.hotspotY * scale : 0;

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(pointer: fine)');
    const sync = () => setFinePointer(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  // Global window scope with bulletproof window + inner scrollbar handoff
  useEffect(() => {
    if (scope !== 'window') return;
    const root = document.documentElement;
    if (!active) {
      root.classList.remove('orias-cursor-skin-active');
      setVisible(false);
      return;
    }

    const hideForNative = () => {
      root.classList.remove('orias-cursor-skin-active');
      setVisible(false);
      pressedRef.current = false;
      downOriginRef.current = null;
      setPressed(false);
      setDragging(false);
      setDragTilt(0);
    };

    const showCustom = () => {
      if (!root.classList.contains('orias-cursor-skin-active')) {
        root.classList.add('orias-cursor-skin-active');
      }
    };

    showCustom();

    const updatePosition = (
      clientX: number,
      clientY: number,
      target: EventTarget | null,
      buttons: number
    ) => {
      lastMoveTsRef.current = performance.now();

      // Seamless handoff to native OS cursor whenever entering ANY scrollbar gutter
      if (isOverAnyScrollbar(clientX, clientY, target)) {
        hideForNative();
        return;
      }

      showCustom();
      if (cursorElRef.current) {
        cursorElRef.current.style.transform = `translate3d(${clientX - hotX}px, ${clientY - hotY}px, 0)`;
      }
      setVisible(true);

      const dx = clientX - lastPosRef.current.x;
      lastPosRef.current = { x: clientX, y: clientY };

      const isBtnHeld = pressedRef.current || buttons === 1;
      if (isBtnHeld && downOriginRef.current) {
        const dist = Math.hypot(
          clientX - downOriginRef.current.x,
          clientY - downOriginRef.current.y
        );
        if (dist > 5) {
          setDragging(true);
          setDragTilt(Math.max(-22, Math.min(22, dx * 1.65)));
          if (tiltTimerRef.current) window.clearTimeout(tiltTimerRef.current);
          tiltTimerRef.current = window.setTimeout(() => setDragTilt(0), 110);
        }
      } else if (!isBtnHeld && pressedRef.current) {
        pressedRef.current = false;
        setPressed(false);
        setDragging(false);
        setDragTilt(0);
      }

      const el = target instanceof HTMLElement ? target : null;
      setHovering(Boolean(el?.closest(INTERACTIVE_SELECTOR)));
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        hideForNative();
        return;
      }
      updatePosition(e.clientX, e.clientY, e.target, e.buttons);
    };

    const onDragOver = (e: DragEvent) => {
      pressedRef.current = true;
      setPressed(true);
      setDragging(true);
      if (!downOriginRef.current) downOriginRef.current = { x: e.clientX, y: e.clientY };
      updatePosition(e.clientX, e.clientY, e.target, 1);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      if (isOverAnyScrollbar(e.clientX, e.clientY, e.target)) {
        hideForNative();
        return;
      }
      pressedRef.current = true;
      downOriginRef.current = { x: e.clientX, y: e.clientY };
      setPressed(true);
      setClickBurst((n) => n + 1);
    };

    // If scroll fires while pointermove is silent (dragging native scrollbar thumb!),
    // immediately hand off to OS cursor so our custom cursor never freezes in place!
    const onScroll = () => {
      if (pressedRef.current && performance.now() - lastMoveTsRef.current > 40) {
        hideForNative();
      }
    };

    const endInteraction = () => {
      pressedRef.current = false;
      downOriginRef.current = null;
      setPressed(false);
      setDragging(false);
      setDragTilt(0);
    };

    const onLeave = () => {
      hideForNative();
    };

    window.addEventListener('pointermove', onPointerMove, { capture: true, passive: true });
    window.addEventListener('dragover', onDragOver, { capture: true, passive: true });
    window.addEventListener('pointerdown', onPointerDown, { capture: true, passive: true });
    window.addEventListener('pointerup', endInteraction, { capture: true, passive: true });
    window.addEventListener('pointercancel', endInteraction, { capture: true, passive: true });
    window.addEventListener('dragend', endInteraction, { capture: true, passive: true });
    window.addEventListener('scroll', onScroll, { capture: true, passive: true });
    window.addEventListener('blur', onLeave);
    document.addEventListener('mouseleave', onLeave);

    return () => {
      root.classList.remove('orias-cursor-skin-active');
      if (tiltTimerRef.current) window.clearTimeout(tiltTimerRef.current);
      window.removeEventListener('pointermove', onPointerMove, { capture: true });
      window.removeEventListener('dragover', onDragOver, { capture: true });
      window.removeEventListener('pointerdown', onPointerDown, { capture: true });
      window.removeEventListener('pointerup', endInteraction, { capture: true });
      window.removeEventListener('pointercancel', endInteraction, { capture: true });
      window.removeEventListener('dragend', endInteraction, { capture: true });
      window.removeEventListener('scroll', onScroll, { capture: true });
      window.removeEventListener('blur', onLeave);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [scope, active, hotX, hotY]);

  if (scope === 'window') {
    if (!active || !mod) return null;
    const overlay = (
      <div
        ref={cursorElRef}
        aria-hidden="true"
        data-testid={testId}
        data-variant={variant}
        className="pointer-events-none fixed left-0 top-0 z-[9999] will-change-transform"
        style={{
          opacity: visible ? 1 : 0,
          transition: 'opacity 90ms ease',
        }}
      >
        {mod.render({ hovering, pressed, dragging, dragTilt, clickBurst, scale })}
      </div>
    );
    return typeof document !== 'undefined' ? createPortal(overlay, document.body) : null;
  }

  // Container scope for local playground previews
  const handleContainerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!active || e.pointerType === 'touch' || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (cursorElRef.current) {
      cursorElRef.current.style.transform = `translate3d(${x - hotX}px, ${y - hotY}px, 0)`;
    }
    setVisible(true);

    const dx = x - lastPosRef.current.x;
    lastPosRef.current = { x, y };

    if (pressedRef.current && downOriginRef.current) {
      const dist = Math.hypot(x - downOriginRef.current.x, y - downOriginRef.current.y);
      if (dist > 5) {
        setDragging(true);
        setDragTilt(Math.max(-22, Math.min(22, dx * 1.65)));
        if (tiltTimerRef.current) window.clearTimeout(tiltTimerRef.current);
        tiltTimerRef.current = window.setTimeout(() => setDragTilt(0), 110);
      }
    }

    const target = e.target as HTMLElement | null;
    setHovering(Boolean(target?.closest(INTERACTIVE_SELECTOR)));
  };

  return (
    <div
      ref={containerRef}
      data-testid={testId}
      data-variant={variant}
      onPointerMove={handleContainerMove}
      onPointerDown={(e) => {
        if (e.pointerType === 'touch' || !containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        pressedRef.current = true;
        downOriginRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
        setPressed(true);
        setClickBurst((n) => n + 1);
      }}
      onPointerUp={() => {
        pressedRef.current = false;
        downOriginRef.current = null;
        setPressed(false);
        setDragging(false);
        setDragTilt(0);
      }}
      onPointerLeave={() => {
        pressedRef.current = false;
        downOriginRef.current = null;
        setVisible(false);
        setPressed(false);
        setDragging(false);
        setDragTilt(0);
        setHovering(false);
      }}
      className={`relative overflow-hidden ${active ? 'orias-cursor-skin-zone' : ''} ${className}`}
    >
      {children}

      {active && mod && (
        <div
          ref={cursorElRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 z-50 will-change-transform"
          style={{
            opacity: visible ? 1 : 0,
            transition: 'opacity 90ms ease',
          }}
        >
          {mod.render({ hovering, pressed, dragging, dragTilt, clickBurst, scale })}
        </div>
      )}
    </div>
  );
}
