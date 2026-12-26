import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { OriasAnimatedIcon, useIconBursts } from '../Icons/UIIcons/OriasIcon';
import { OriasEdgeEnergyOverlay, OriasScrollArea } from '../Bars/OriasScrollBar';
import { OriasSearchBar } from './OriasSearchBar';
import { calculateVerticalCometGlide, type VerticalRect } from '../../lib/physics/Tabs/tabs';

export interface OriasSideNavItem {
  id: string;
  label: string;
  shortLabel?: string;
  iconId?: string;
  icon?: ReactNode;
  badge?: string | number;
}

export interface OriasSideNavGroup {
  id: string;
  /** Group / magical realm title */
  title: string;
  /** Optional short rune subtitle shown inside the astrolabe crystal core */
  rune?: string;
  /** Optional Tactile Clay icon ID for the orbiting realm medallion */
  iconId?: string;
  /** Whether this realm starts focused on the astrolabe zenith */
  defaultOpen?: boolean;
  items: readonly OriasSideNavItem[];
}

export interface OriasSideNavBrand {
  title: string;
  ariaLabel?: string;
  logo?: ReactNode;
  onClick?: () => void;
}

export interface OriasSideNavigationProps {
  /** Flat navigation items (used when `groups` is not provided) */
  items?: readonly OriasSideNavItem[];
  /**
   * Optional Arcane Astrolabe Dial wizard-themed navigation groups.
   * When provided, renders a rotating celestial rune compass at the top of the rail
   * where orbiting realm medallions lock into the 12-o'clock Golden Zenith Pointer
   * and vortex-summon that realm's items below (zero dropdown/accordion UI).
   */
  groups?: readonly OriasSideNavGroup[];
  /** @deprecated Legacy prop retained for backwards compatibility */
  accordionGroups?: boolean;
  /** @deprecated Legacy prop retained for backwards compatibility */
  showGroupWandControl?: boolean;
  activeId: string;
  onSelect: (id: string) => void;
  brand?: OriasSideNavBrand;
  /** Controlled desktop rail collapsed state */
  collapsed?: boolean;
  /** Uncontrolled initial collapsed state (default false) */
  defaultCollapsed?: boolean;
  onToggleCollapse?: (nextCollapsed: boolean) => void;
  /** Render inline inside a bounded container instead of full-height sticky app chrome (default `false`) */
  embedded?: boolean;
  /** Controlled mobile sheet open state */
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
  /** Optional shared bursts map from useIconBursts() */
  bursts?: Record<string, number>;
  onTriggerBurst?: (key: string) => void;
  desktopAriaLabel?: string;
  mobileAriaLabel?: string;
  collapseLabel?: string;
  expandLabel?: string;
  /** Optional normalized page scroll progress (`0..1`) that gently rotates the active item's Citrine star */
  scrollProgress?: number;
  footer?: ReactNode;
  mobileFooter?: ReactNode;
  className?: string;
}

interface FloatingPillState {
  top: number;
  height: number;
  phase: 'idle' | 'stretch' | 'settle';
  durationMs: number;
  easing: string;
  scaleX: number;
  ready: boolean;
}

interface HoverGhostState {
  top: number;
  height: number;
  visible: boolean;
}

interface CollapsedTooltipState {
  label: string;
  badge?: string | number;
  sublabel?: string;
  x: number;
  y: number;
}

const MOBILE_FOLD_DURATION_MS = 270;
const EMPTY_NAV_ITEMS: readonly OriasSideNavItem[] = [];
const EMPTY_NAV_GROUPS: readonly OriasSideNavGroup[] = [];
const ASTROLABE_ORBIT_RADIUS = 76;
const MAX_ORBIT_SLOTS = 6;
const ASTROLABE_WHEEL_COOLDOWN_MS = 170;
const ASTROLABE_TICKS = Array.from({ length: 36 }, (_, idx) => idx);
const PORTAL_SPARK_VECTORS: readonly { sx: string; sy: string; ice?: boolean; size: number }[] = [
  { sx: '-44px', sy: '-28px', size: 8 },
  { sx: '46px', sy: '-24px', ice: true, size: 8 },
  { sx: '0px', sy: '-54px', size: 7 },
  { sx: '-46px', sy: '26px', ice: true, size: 7 },
  { sx: '44px', sy: '28px', size: 8 },
  { sx: '0px', sy: '52px', ice: true, size: 7 },
];

function NavStarSparkle({ size = 12, color = '#FFD426', stroke = '#E5B800' }: { size?: number; color?: string; stroke?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 0.6L9.95 6.05L15.4 8L9.95 9.95L8 15.4L6.05 9.95L0.6 8L6.05 6.05L8 0.6Z"
        fill={color}
        stroke={stroke}
        strokeWidth="0.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * OriasSideNavigation — Desktop Collapsible Crystal Prism Rail + Mobile Floating Crystal Sheet
 *
 * Signature features:
 * - Zero-jump locked icon column (256px <-> 68px) with 20px Tactile Clay 3D icons
 * - Two-phase "Comet Ribbon Glide" active pill + Magnetic Hover Ghost Pill
 * - Floating Crystal Tooltips in collapsed rail mode (never clipped by overflow)
 * - Auto-scroll active item into view + seamless CSS mask edge fades + Rodless Edge Energy Scrollbar
 * - Optional "Arcane Astrolabe Dial" rotating rune compass group switcher (`groups` prop)
 */
export function OriasSideNavigation({
  items = EMPTY_NAV_ITEMS,
  groups,
  activeId,
  onSelect,
  brand = { title: 'Orias' },
  collapsed,
  defaultCollapsed = false,
  onToggleCollapse,
  embedded = false,
  mobileOpen = false,
  onCloseMobile,
  bursts: externalBursts,
  onTriggerBurst: externalTriggerBurst,
  desktopAriaLabel = 'Navigasi utama',
  mobileAriaLabel = 'Navigasi mobile',
  collapseLabel = 'Sempitkan navigasi samping',
  expandLabel = 'Bentangkan navigasi samping',
  scrollProgress,
  footer,
  mobileFooter,
  className = '',
}: OriasSideNavigationProps) {
  const internalBurstsApi = useIconBursts();
  const bursts = externalBursts ?? internalBurstsApi.bursts;
  const triggerBurst = externalTriggerBurst ?? internalBurstsApi.triggerBurst;

  const isGrouped = Boolean(groups && groups.length > 0);
  const groupList = groups ?? EMPTY_NAV_GROUPS;

  const [internalCollapsed, setInternalCollapsed] = useState(defaultCollapsed);
  const isControlledCollapsed = collapsed !== undefined;
  const railCollapsed = isControlledCollapsed ? collapsed : internalCollapsed;
  const [brandSlotHovered, setBrandSlotHovered] = useState(false);
  const [isTucking, setIsTucking] = useState(false);

  // ── Arcane Celestial Portal Astrolabe State ──
  const resolveInitialGroupIndex = (): number => {
    if (!groups || groups.length === 0) return 0;
    const ownerIdx = groups.findIndex((g) => g.items.some((i) => i.id === activeId));
    if (ownerIdx >= 0) return ownerIdx;
    const defaultOpenIdx = groups.findIndex((g) => g.defaultOpen);
    return defaultOpenIdx >= 0 ? defaultOpenIdx : 0;
  };

  const [activeGroupId, setActiveGroupId] = useState<string>(() => {
    if (!groups || groups.length === 0) return '';
    return groups[resolveInitialGroupIndex()].id;
  });

  const [dialRotationDeg, setDialRotationDeg] = useState<number>(0);
  const [orbitOffset, setOrbitOffset] = useState<number>(0);
  const [isDraggingRing, setIsDraggingRing] = useState(false);
  const [castTick, setCastTick] = useState(0);
  const [constellationOpen, setConstellationOpen] = useState(false);
  const [constellationQuery, setConstellationQuery] = useState('');
  const [constellationSearchExpanded, setConstellationSearchExpanded] = useState(false);
  const [constellationAnchor, setConstellationAnchor] = useState<{ left: number; top: number }>({
    left: 272,
    top: 84,
  });

  const asideRef = useRef<HTMLElement | null>(null);
  const glassSheenRef = useRef<HTMLSpanElement | null>(null);
  const astrolabeWheelRef = useRef<HTMLDivElement | null>(null);
  const portalStageRef = useRef<HTMLDivElement | null>(null);
  const constellationRef = useRef<HTMLDivElement | null>(null);
  const lastWheelSpinRef = useRef(0);
  const prevSyncedActiveIdRef = useRef(activeId);
  const dragStateRef = useRef<{
    active: boolean;
    engaged: boolean;
    pointerId: number;
    startX: number;
    startY: number;
    lastAngleDeg: number;
    accumDeltaDeg: number;
  }>({
    active: false,
    engaged: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    lastAngleDeg: 0,
    accumDeltaDeg: 0,
  });

  const activeGroupIndex = useMemo(() => {
    if (!isGrouped) return -1;
    const idx = groupList.findIndex((g) => g.id === activeGroupId);
    return idx >= 0 ? idx : 0;
  }, [isGrouped, groupList, activeGroupId]);

  const activeGroup = isGrouped && activeGroupIndex >= 0 ? groupList[activeGroupIndex] : null;

  // All non-active groups orbit around the central Dimensional Vortex Portal
  const otherGroups = useMemo(() => {
    if (!isGrouped || !activeGroup) return EMPTY_NAV_GROUPS;
    return groupList.filter((g) => g.id !== activeGroup.id);
  }, [isGrouped, groupList, activeGroup]);

  // Window of at most 6 orbiting satellites so the astrolabe ring NEVER crowds even with 20+ groups
  const visibleOrbitGroups = useMemo(() => {
    const count = otherGroups.length;
    if (count === 0) return EMPTY_NAV_GROUPS;
    if (count <= MAX_ORBIT_SLOTS) return otherGroups;
    const safeOffset = ((orbitOffset % count) + count) % count;
    const slice: OriasSideNavGroup[] = [];
    for (let i = 0; i < MAX_ORBIT_SLOTS; i++) {
      slice.push(otherGroups[(safeOffset + i) % count]);
    }
    return slice;
  }, [otherGroups, orbitOffset]);

  const filteredConstellationGroups = useMemo(() => {
    const q = constellationQuery.trim().toLowerCase();
    if (!q) return groupList;
    return groupList.filter(
      (g) =>
        g.title.toLowerCase().includes(q) ||
        (g.rune && g.rune.toLowerCase().includes(q)) ||
        g.items.some((item) => item.label.toLowerCase().includes(q))
    );
  }, [groupList, constellationQuery]);

  const summonRealmToPortal = useCallback(
    (targetGroupId: string, spinDirection: -1 | 1 = 1) => {
      if (!groups || groups.length === 0) return;
      const exists = groups.some((g) => g.id === targetGroupId);
      if (!exists) return;

      setActiveGroupId((prevId) => (prevId === targetGroupId ? prevId : targetGroupId));
      setDialRotationDeg((curr) => curr + spinDirection * 60);
      setCastTick((t) => t + 1);
      setTooltip(null);
      setConstellationOpen(false);
      setConstellationQuery('');
      setConstellationSearchExpanded(false);
      triggerBurst(`astrolabe-${targetGroupId}`);
    },
    [groups, triggerBurst]
  );

  const shiftOrbitConstellation = useCallback(
    (delta: -1 | 1) => {
      if (!groups || groups.length <= 1) return;
      if (otherGroups.length > MAX_ORBIT_SLOTS) {
        setOrbitOffset((prev) => (prev + delta + otherGroups.length) % otherGroups.length);
        setDialRotationDeg((curr) => curr - delta * 60);
        return;
      }
      const baseIdx = activeGroupIndex >= 0 ? activeGroupIndex : 0;
      const nextIdx = (baseIdx + delta + groups.length) % groups.length;
      summonRealmToPortal(groups[nextIdx].id, delta);
    },
    [groups, otherGroups.length, activeGroupIndex, summonRealmToPortal]
  );

  const openConstellationDeck = useCallback(
    (triggerEl?: HTMLElement | null) => {
      if (!isGrouped) return;
      setTooltip(null);
      setConstellationOpen((wasOpen) => {
        if (wasOpen) return false;
        const asideBox = asideRef.current?.getBoundingClientRect();
        const triggerBox = triggerEl?.getBoundingClientRect() ?? asideBox;
        const deckWidth = groupList.length > 6 ? 336 : 292;
        const rawLeft = (asideBox?.right ?? 256) + 14;
        const clampedLeft = Math.max(
          16,
          Math.min(rawLeft, window.innerWidth - deckWidth - 16)
        );
        const rawTop = (triggerBox?.top ?? 80) - 18;
        const clampedTop = Math.max(16, Math.min(rawTop, window.innerHeight - 410));
        setConstellationAnchor({ left: Math.round(clampedLeft), top: Math.round(clampedTop) });
        return true;
      });
    },
    [isGrouped, groupList.length]
  );

  // Close Astral Constellation Deck on Escape (when search is not active) or outside click
  useEffect(() => {
    if (!constellationOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (constellationSearchExpanded || constellationQuery.length > 0) return;
        setConstellationOpen(false);
      }
    };
    const handlePointerDownOutside = (e: MouseEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      if (constellationRef.current?.contains(target)) return;
      if (asideRef.current?.contains(target)) return;
      setConstellationOpen(false);
      setConstellationQuery('');
      setConstellationSearchExpanded(false);
    };
    window.addEventListener('keydown', handleKey);
    window.addEventListener('mousedown', handlePointerDownOutside);
    return () => {
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('mousedown', handlePointerDownOutside);
    };
  }, [constellationOpen, constellationSearchExpanded, constellationQuery]);

  // Sync Portal cleanly ONLY when `activeId` changes externally to an item in a different realm
  useEffect(() => {
    if (!isGrouped || !groups || groups.length === 0) return;
    if (prevSyncedActiveIdRef.current === activeId) return;
    prevSyncedActiveIdRef.current = activeId;
    const owner = groups.find((g) => g.items.some((i) => i.id === activeId));
    if (owner && owner.id !== activeGroupId) {
      summonRealmToPortal(owner.id, 1);
    }
  }, [activeId, isGrouped, groups, activeGroupId, summonRealmToPortal]);

  // Keep activeGroupId valid if `groups` prop changes dynamically
  useEffect(() => {
    if (!isGrouped || !groups || groups.length === 0) return;
    const exists = groups.some((g) => g.id === activeGroupId);
    if (!exists) {
      setActiveGroupId(groups[0].id);
      setDialRotationDeg(0);
      setOrbitOffset(0);
    }
  }, [isGrouped, groups, activeGroupId]);

  useEffect(() => {
    const el = astrolabeWheelRef.current;
    if (!el || !isGrouped || groupList.length <= 1) return;

    const handleAstrolabeWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) < 4 && Math.abs(event.deltaX) < 4) return;
      if (event.cancelable) event.preventDefault();
      const now = Date.now();
      if (now - lastWheelSpinRef.current < ASTROLABE_WHEEL_COOLDOWN_MS) return;
      lastWheelSpinRef.current = now;
      const delta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
      shiftOrbitConstellation(delta > 0 ? 1 : -1);
    };

    el.addEventListener('wheel', handleAstrolabeWheel, { passive: false });
    return () => {
      el.removeEventListener('wheel', handleAstrolabeWheel);
    };
  }, [isGrouped, groupList.length, railCollapsed, shiftOrbitConstellation]);

  // Grab & Spin the Celestial Astrolabe Ring directly with pointer drag
  const handleStagePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!isGrouped || groupList.length <= 1) return;
    // Allow direct button clicks to initiate without hijacking unless dragged > 7px
    const stageEl = portalStageRef.current;
    if (!stageEl) return;
    const box = stageEl.getBoundingClientRect();
    const cx = box.left + box.width / 2;
    const cy = box.top + box.height / 2;
    const angleDeg = (Math.atan2(event.clientY - cy, event.clientX - cx) * 180) / Math.PI;
    dragStateRef.current = {
      active: true,
      engaged: false,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      lastAngleDeg: angleDeg,
      accumDeltaDeg: 0,
    };
  };

  const handleStagePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag.active || drag.pointerId !== event.pointerId) return;
    const dist = Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY);
    if (!drag.engaged) {
      if (dist < 8) return;
      drag.engaged = true;
      setIsDraggingRing(true);
      setTooltip(null);
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        // Ignore capture error if pointer released
      }
    }

    const stageEl = portalStageRef.current;
    if (!stageEl) return;
    const box = stageEl.getBoundingClientRect();
    const cx = box.left + box.width / 2;
    const cy = box.top + box.height / 2;
    const nextAngleDeg = (Math.atan2(event.clientY - cy, event.clientX - cx) * 180) / Math.PI;
    let delta = nextAngleDeg - drag.lastAngleDeg;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    drag.lastAngleDeg = nextAngleDeg;
    drag.accumDeltaDeg += delta;

    setDialRotationDeg((curr) => curr + delta);

    if (Math.abs(drag.accumDeltaDeg) >= 48) {
      const stepDir: -1 | 1 = drag.accumDeltaDeg > 0 ? -1 : 1;
      drag.accumDeltaDeg = 0;
      if (otherGroups.length > MAX_ORBIT_SLOTS) {
        setOrbitOffset((prev) => (prev + stepDir + otherGroups.length) % otherGroups.length);
      } else {
        const baseIdx = activeGroupIndex >= 0 ? activeGroupIndex : 0;
        const nextIdx = (baseIdx + stepDir + groupList.length) % groupList.length;
        setActiveGroupId(groupList[nextIdx].id);
        setCastTick((t) => t + 1);
      }
    }
  };

  const handleStagePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag.active || drag.pointerId !== event.pointerId) return;
    const wasEngaged = drag.engaged;
    drag.active = false;
    drag.engaged = false;
    drag.pointerId = -1;
    if (wasEngaged) {
      setIsDraggingRing(false);
      try {
        event.currentTarget.releasePointerCapture(event.pointerId);
      } catch {
        // Ignore release error
      }
    }
  };

  // Determine whether the active item is inside the currently summoned Astrolabe realm
  const activeItemVisible = useMemo(() => {
    if (!isGrouped || !activeGroup) return true;
    return activeGroup.items.some((i) => i.id === activeId);
  }, [isGrouped, activeGroup, activeId]);

  const handleToggleCollapse = () => {
    const next = !railCollapsed;
    setBrandSlotHovered(false);
    setTooltip(null);
    triggerBurst('rail-toggle');
    if (!isControlledCollapsed) {
      setInternalCollapsed(next);
    }
    onToggleCollapse?.(next);
  };

  // Desktop Magnetic Rail glow pulse key
  const [railPulseKey, setRailPulseKey] = useState(0);
  const prevCollapsedRef = useRef(railCollapsed);

  // Comet Ribbon Glide + Magnetic Hover Ghost refs & state
  const navRef = useRef<HTMLElement | null>(null);
  const mobileNavRef = useRef<HTMLElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const lastRectRef = useRef<VerticalRect | null>(null);
  const prevActiveRef = useRef<string>(activeId);
  const timersRef = useRef<number[]>([]);

  const [landTick, setLandTick] = useState(0);
  const [pill, setPill] = useState<FloatingPillState>({
    top: 0,
    height: 40,
    phase: 'idle',
    durationMs: 0,
    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
    scaleX: 1,
    ready: false,
  });

  const [hoverGhost, setHoverGhost] = useState<HoverGhostState>({
    top: 0,
    height: 40,
    visible: false,
  });
  const [hoveredOrderIdx, setHoveredOrderIdx] = useState<number | null>(null);

  // Fallback window scroll progress if caller does not pass `scrollProgress`
  const [windowScrollPct, setWindowScrollPct] = useState(0);
  useEffect(() => {
    if (scrollProgress !== undefined || typeof window === 'undefined') return;
    const onScroll = () => {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      setWindowScrollPct(Math.min(1, Math.max(0, window.scrollY / max)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [scrollProgress]);

  const effectiveScrollProgress = scrollProgress ?? windowScrollPct;
  const starScrollDeg = Math.round(Math.min(1, Math.max(0, effectiveScrollProgress)) * 360);

  const [tooltip, setTooltip] = useState<CollapsedTooltipState | null>(null);
  const [hasTopFade, setHasTopFade] = useState(false);
  const [hasBottomFade, setHasBottomFade] = useState(false);

  const updateNavFades = useCallback(() => {
    const el = navRef.current;
    if (!el) return;
    const scrollable = el.scrollHeight > el.clientHeight + 2;
    setHasTopFade(scrollable && el.scrollTop > 6);
    setHasBottomFade(scrollable && el.scrollTop + el.clientHeight < el.scrollHeight - 6);
  }, []);

  const clearGlideTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const measureItemRect = useCallback((itemId: string): VerticalRect | null => {
    const navEl = navRef.current;
    const btnEl = itemRefs.current[itemId];
    if (!navEl || !btnEl) return null;
    const navBox = navEl.getBoundingClientRect();
    const btnBox = btnEl.getBoundingClientRect();
    if (btnBox.height < 4) return null;
    return {
      top: Math.round(btnBox.top - navBox.top + navEl.scrollTop),
      height: Math.round(btnBox.height),
    };
  }, []);

  // Measure initial position & animate Comet Ribbon Glide whenever activeId changes
  useLayoutEffect(() => {
    if (!activeItemVisible) return;
    const nextRect = measureItemRect(activeId);
    if (!nextRect) return;

    const prevRect = lastRectRef.current;
    const changed = prevActiveRef.current !== activeId;
    prevActiveRef.current = activeId;

    if (!prevRect || !changed) {
      lastRectRef.current = nextRect;
      setPill((curr) => {
        if (
          curr.ready &&
          curr.top === nextRect.top &&
          curr.height === nextRect.height &&
          curr.phase === 'idle' &&
          curr.durationMs === 0 &&
          curr.scaleX === 1
        ) {
          return curr;
        }
        return {
          top: nextRect.top,
          height: nextRect.height,
          phase: 'idle',
          durationMs: 0,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          scaleX: 1,
          ready: true,
        };
      });
      return;
    }

    clearGlideTimers();
    const glide = calculateVerticalCometGlide(prevRect, nextRect);

    // Phase 1: Elastic Comet Stretch toward destination
    setPill({
      top: glide.stretchTop,
      height: glide.stretchHeight,
      phase: 'stretch',
      durationMs: glide.stretchDurationMs,
      easing: 'cubic-bezier(0.2, 0.85, 0.35, 1)',
      scaleX: 0.955,
      ready: true,
    });

    // Phase 2: Playful Spring Settle + Star Twinkle Pop on arrival
    const settleTimer = window.setTimeout(() => {
      setPill({
        top: glide.targetTop,
        height: glide.targetHeight,
        phase: 'settle',
        durationMs: glide.settleDurationMs,
        easing: 'cubic-bezier(0.34, 1.48, 0.64, 1)',
        scaleX: 1,
        ready: true,
      });
      setLandTick((n) => n + 1);
      lastRectRef.current = nextRect;

      const idleTimer = window.setTimeout(() => {
        setPill((curr) => ({ ...curr, phase: 'idle' }));
      }, glide.settleDurationMs + 20);
      timersRef.current.push(idleTimer);
    }, glide.stretchDurationMs);

    timersRef.current.push(settleTimer);
    return () => clearGlideTimers();
  }, [activeId, activeItemVisible, items, groups, measureItemRect, clearGlideTimers]);

  // Auto-scroll active item smoothly into view when activeId changes
  useEffect(() => {
    if (!activeItemVisible) return;
    const btnEl = itemRefs.current[activeId];
    if (btnEl && typeof btnEl.scrollIntoView === 'function') {
      btnEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [activeId, activeItemVisible]);

  // Re-sync floating pill smoothly after realm switches or resize
  useEffect(() => {
    const syncRect = () => {
      updateNavFades();
      if (!activeItemVisible) return;
      const rect = measureItemRect(activeId);
      if (!rect) return;
      lastRectRef.current = rect;
      setPill((curr) => {
        if (
          curr.ready &&
          curr.top === rect.top &&
          curr.height === rect.height &&
          curr.phase === 'idle' &&
          curr.durationMs === 0 &&
          curr.scaleX === 1
        ) {
          return curr;
        }
        return {
          ...curr,
          top: rect.top,
          height: rect.height,
          phase: 'idle',
          durationMs: 0,
          scaleX: 1,
          ready: true,
        };
      });
    };

    syncRect();
    const postTransitionTimer = window.setTimeout(syncRect, 140);

    const navEl = navRef.current;
    if (!navEl || typeof ResizeObserver === 'undefined') {
      return () => window.clearTimeout(postTransitionTimer);
    }
    const ro = new ResizeObserver(syncRect);
    ro.observe(navEl);
    window.addEventListener('resize', syncRect);
    return () => {
      window.clearTimeout(postTransitionTimer);
      ro.disconnect();
      window.removeEventListener('resize', syncRect);
    };
  }, [activeId, activeItemVisible, railCollapsed, activeGroupId, measureItemRect, updateNavFades]);

  useEffect(() => {
    if (prevCollapsedRef.current !== railCollapsed) {
      const collapsing = railCollapsed;
      prevCollapsedRef.current = railCollapsed;
      setRailPulseKey((k) => k + 1);
      setBrandSlotHovered(false);
      setHoverGhost((g) => ({ ...g, visible: false }));

      if (collapsing) {
        setIsTucking(true);
        const timer = window.setTimeout(() => setIsTucking(false), 320);
        return () => window.clearTimeout(timer);
      }
      setIsTucking(false);
    }
  }, [railCollapsed]);

  // Mobile Diagonal Corner Unfold / Fold lifecycle so closing animates smoothly before unmounting
  const [mobileRendered, setMobileRendered] = useState(mobileOpen);
  const [mobileClosing, setMobileClosing] = useState(false);

  useEffect(() => {
    if (mobileOpen) {
      setMobileRendered(true);
      setMobileClosing(false);
      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') onCloseMobile?.();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
    if (mobileRendered) {
      setMobileClosing(true);
      const timer = window.setTimeout(() => {
        setMobileRendered(false);
        setMobileClosing(false);
      }, MOBILE_FOLD_DURATION_MS);
      return () => window.clearTimeout(timer);
    }
  }, [mobileOpen, mobileRendered, onCloseMobile]);

  const handleSelectItem = (id: string) => {
    triggerBurst(`nav-${id}`);
    setHoverGhost((g) => ({ ...g, visible: false }));
    onSelect(id);
  };

  const handleItemPointerEnter = (
    item: OriasSideNavItem,
    isActive: boolean,
    el: HTMLButtonElement
  ) => {
    if (!isActive) {
      const navEl = navRef.current;
      if (navEl) {
        const navBox = navEl.getBoundingClientRect();
        const btnBox = el.getBoundingClientRect();
        setHoverGhost({
          top: Math.round(btnBox.top - navBox.top + navEl.scrollTop),
          height: Math.round(btnBox.height),
          visible: true,
        });
      }
    } else {
      setHoverGhost((g) => ({ ...g, visible: false }));
    }

    if (railCollapsed) {
      const rect = el.getBoundingClientRect();
      setTooltip({
        label: item.label,
        badge: item.badge,
        x: rect.right + 12,
        y: rect.top + rect.height / 2,
      });
    }
  };

  const handleCollapsedAstrolabePointerEnter = (
    group: OriasSideNavGroup,
    el: HTMLButtonElement
  ) => {
    setHoverGhost((g) => ({ ...g, visible: false }));
    const rect = el.getBoundingClientRect();
    setTooltip({
      label: group.title,
      badge: group.items.length,
      x: rect.right + 12,
      y: rect.top + rect.height / 2,
    });
  };

  const handleOrbitNodePointerEnter = (
    group: OriasSideNavGroup,
    _hasActivePage: boolean,
    el: HTMLButtonElement
  ) => {
    if (isDraggingRing) return;
    const rect = el.getBoundingClientRect();
    setTooltip({
      label: group.title,
      badge: group.items.length,
      x: rect.right + 12,
      y: rect.top + rect.height / 2,
    });
  };

  const isGliding = pill.phase === 'stretch';

  const renderBrandGem = (size: 'desktop' | 'mobile') => {
    if (brand.logo) return brand.logo;
    const boxClass =
      size === 'desktop' ? 'w-7 h-7 rounded-[10px]' : 'w-8 h-8 rounded-[11px]';
    const starSize = size === 'desktop' ? 14 : 15;
    return (
      <span
        aria-hidden="true"
        className={`relative inline-flex ${boxClass} items-center justify-center shrink-0 border border-white/55 shadow-[0_3.5px_0_0_#341391,0_10px_18px_-6px_rgba(82,39,204,0.52),inset_0_2px_1px_rgba(255,255,255,0.65),inset_0_-2px_4px_rgba(36,12,108,0.35)] transition-transform duration-200 group-hover:scale-108 group-hover:-rotate-4`}
        style={{
          background:
            'radial-gradient(circle at 28% 22%, #9E82FF 0%, #6A3EE6 44%, #4D22C4 78%, #3A7EE6 100%)',
        }}
      >
        {/* Crisp 3D Glass Top Specular Pill */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-[3px] left-[4px] right-[4px] h-[4px] rounded-full bg-gradient-to-b from-white/80 to-white/10"
        />
        <span className="relative z-10 drop-shadow-[0_1.5px_2px_rgba(42,14,120,0.45)]">
          <NavStarSparkle size={starSize} />
        </span>
      </span>
    );
  };

  const renderDesktopNavItem = (
    item: OriasSideNavItem,
    orderIdx: number,
    options?: { vortexTick?: number; realmId?: string }
  ) => {
    const isActive = item.id === activeId;
    const displayLabel = item.shortLabel ?? item.label;
    const vortexTick = options?.vortexTick ?? 0;
    const vortexAnim = vortexTick > 0 ? 'orias-vortex-item-in' : undefined;

    // Subtle tactile magnetic wave offset when sweeping cursor vertically across items
    const waveDist =
      !railCollapsed && hoveredOrderIdx !== null ? Math.abs(orderIdx - hoveredOrderIdx) : 99;
    const waveOffsetPx =
      waveDist === 0 ? 5 : waveDist === 1 ? 2.5 : waveDist === 2 ? 1 : 0;

    return (
      <li
        key={options?.realmId ? `${options.realmId}-${item.id}-v${vortexTick}` : item.id}
        className={vortexAnim}
        style={
          vortexAnim
            ? { animationDelay: `${orderIdx * 45}ms` }
            : undefined
        }
      >
        <button
          ref={(el) => {
            itemRefs.current[item.id] = el;
          }}
          type="button"
          onClick={() => handleSelectItem(item.id)}
          onMouseEnter={(e) => {
            setHoveredOrderIdx(orderIdx);
            handleItemPointerEnter(item, isActive, e.currentTarget);
          }}
          onFocus={(e) => {
            setHoveredOrderIdx(orderIdx);
            handleItemPointerEnter(item, isActive, e.currentTarget);
          }}
          onMouseLeave={() => {
            setTooltip(null);
          }}
          onBlur={() => {
            setTooltip(null);
            setHoveredOrderIdx(null);
          }}
          aria-current={isActive ? 'page' : undefined}
          aria-label={railCollapsed ? displayLabel : undefined}
          className={`group relative w-full px-[11px] py-2.5 rounded-[13px] text-left text-sm flex items-center justify-between gap-2 whitespace-nowrap overflow-hidden transition-[color,transform,padding] duration-200 active:scale-[0.985] cursor-pointer ${
            isActive
              ? 'text-[#1A1429] font-semibold'
              : 'text-[#545A6E] hover:text-[#1A1429] font-medium'
          }`}
        >
          <span
            style={{
              transform: waveOffsetPx > 0 ? `translate3d(${waveOffsetPx}px, 0, 0)` : undefined,
              transition: 'transform 220ms cubic-bezier(0.22, 1.2, 0.36, 1)',
            }}
            className="inline-flex items-center gap-2.5 min-w-0"
          >
            {/* Fixed 22px icon anchor: crisp 3D elevation on active & hover */}
            <span
              data-nav-icon-slot={item.id}
              className={`w-[22px] h-[22px] inline-flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-112 group-hover:-rotate-3 ${
                isActive
                  ? 'drop-shadow-[0_3px_4px_rgba(82,39,204,0.24)]'
                  : 'drop-shadow-[0_2px_2px_rgba(82,39,204,0.12)] group-hover:drop-shadow-[0_4px_6px_rgba(82,39,204,0.26)]'
              }`}
            >
              {item.icon ? (
                item.icon
              ) : (
                <OriasAnimatedIcon
                  iconId={item.iconId ?? 'spark-prism'}
                  size={20}
                  strokeWidth={1.75}
                  variant={isActive ? 'duotone-ice' : 'duotone-purple'}
                  active={isActive}
                  burstKey={bursts[`nav-${item.id}`] ?? 0}
                  compact
                />
              )}
            </span>
            <span
              style={{
                transitionDelay: railCollapsed
                  ? '0ms'
                  : `${Math.min(orderIdx * 14, 120)}ms`,
              }}
              className={`truncate transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                railCollapsed
                  ? 'opacity-0 -translate-x-2.5 pointer-events-none'
                  : 'opacity-100 translate-x-0'
              }`}
            >
              {displayLabel}
            </span>
          </span>

          {/* Scroll-Synced Spinning 4-Point Citrine Star Sparkle on Active Item or Badge */}
          {isActive ? (
            <span
              key={`star-${item.id}-${landTick}`}
              aria-hidden="true"
              className={`relative inline-flex items-center justify-center w-4 h-4 shrink-0 transition-opacity duration-150 ${
                railCollapsed ? 'opacity-0' : 'opacity-100 delay-75'
              }`}
            >
              {landTick > 0 && (
                <span className="orias-nav-star-halo pointer-events-none absolute inset-0 rounded-full bg-[#FFD426]/45" />
              )}
              <span className="orias-nav-star-land inline-flex items-center justify-center">
                <span
                  style={{
                    transform: `rotate(${starScrollDeg}deg)`,
                    transition: 'transform 140ms ease-out',
                  }}
                  className="inline-flex items-center justify-center will-change-transform"
                >
                  <NavStarSparkle size={13} />
                </span>
              </span>
            </span>
          ) : item.badge !== undefined && !railCollapsed ? (
            <span className="text-[10px] font-mono font-semibold text-[#5227CC] bg-[#EFEAFE] px-1.5 py-0.5 rounded-[7px] shrink-0">
              {item.badge}
            </span>
          ) : null}
        </button>
      </li>
    );
  };

  const renderDesktopAstrolabeDial = () => {
    if (!isGrouped || !activeGroup) return null;
    const activeIconId = activeGroup.iconId ?? activeGroup.items[0]?.iconId ?? 'spark-prism';

    // Collapsed 68px Rail: Mini Swirling Dimensional Portal Orb
    if (railCollapsed) {
      return (
        <div
          ref={astrolabeWheelRef}
          className="shrink-0 px-3 pt-1 pb-2 flex flex-col items-center gap-2.5"
          data-testid="nav-astrolabe-collapsed"
        >
          <button
            type="button"
            onClick={(e) => openConstellationDeck(e.currentTarget)}
            onMouseEnter={(e) => handleCollapsedAstrolabePointerEnter(activeGroup, e.currentTarget)}
            onFocus={(e) => handleCollapsedAstrolabePointerEnter(activeGroup, e.currentTarget)}
            onMouseLeave={() => setTooltip(null)}
            onBlur={() => setTooltip(null)}
            data-testid="nav-astrolabe-mini-orb"
            aria-label={`Portal Realm: ${activeGroup.title} — click to open all realms`}
            className="orias-portal-vortex !w-[44px] !h-[44px]"
          >
            <span className="orias-portal-vortex-clip" aria-hidden="true">
              <span className="orias-portal-swirl-a" />
              <span className="orias-portal-swirl-b" />
              <span className="orias-portal-horizon !inset-[3px]" />
            </span>
            <span className="orias-portal-core-glow !w-[28px] !h-[28px]" aria-hidden="true" />
            {castTick > 0 && (
              <span key={`mini-ring-${castTick}`} aria-hidden="true" className="orias-portal-warp-ring" />
            )}
            <span key={`mini-icon-${activeGroup.id}-${castTick}`} className="orias-portal-active-icon">
              <OriasAnimatedIcon
                iconId={activeIconId}
                size={21}
                variant="duotone-ice"
                active
                burstKey={bursts[`astrolabe-${activeGroup.id}`] ?? 0}
                compact
              />
            </span>
          </button>
          <div key={`mini-rift-${castTick}`} aria-hidden="true" className="orias-astrolabe-rift w-full" />
        </div>
      );
    }

    // Expanded 256px Rail: Grand Living Dimensional Portal Astrolabe (Zero Carousel Arrows!)
    return (
      <div
        ref={astrolabeWheelRef}
        className="shrink-0 px-3 pt-1 pb-1.5 select-none"
        data-testid="nav-astrolabe-dial"
        data-active-realm={activeGroup.id}
        data-orbit-count={visibleOrbitGroups.length}
        data-total-realms={groupList.length}
      >
        {/* 196x196 Interactive Celestial Portal Stage (Drag Ring or Scroll to Spin Orbit) */}
        <div
          ref={portalStageRef}
          className="orias-portal-stage"
          data-dragging={isDraggingRing ? 'true' : 'false'}
          onPointerDown={handleStagePointerDown}
          onPointerMove={handleStagePointerMove}
          onPointerUp={handleStagePointerUp}
          onPointerCancel={handleStagePointerUp}
          role="region"
          aria-label="Arcane Portal Astrolabe"
        >
          {/* Ambient Prismatic Halo Aura */}
          <span aria-hidden="true" className="orias-portal-aura" />

          {/* Outer Sacred Geometry & 36-Degree Rune Ring */}
          <svg
            aria-hidden="true"
            viewBox="0 0 196 196"
            className="orias-astrolabe-ring-outer"
            style={{ transform: `rotate(${dialRotationDeg}deg)` }}
          >
            <defs>
              <linearGradient id="oriasPortalOuterGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6D3DF5" stopOpacity="0.6" />
                <stop offset="50%" stopColor="#38AEFF" stopOpacity="0.56" />
                <stop offset="100%" stopColor="#FFD426" stopOpacity="0.7" />
              </linearGradient>
            </defs>
            {/* Outer Celestial Perimeter */}
            <circle
              cx="98"
              cy="98"
              r="94"
              fill="none"
              stroke="url(#oriasPortalOuterGrad)"
              strokeWidth="1.2"
              strokeDasharray="3 5"
            />
            {/* Main Satellite Orbit Track */}
            <circle
              cx="98"
              cy="98"
              r={ASTROLABE_ORBIT_RADIUS}
              fill="none"
              stroke="url(#oriasPortalOuterGrad)"
              strokeWidth="1.5"
            />
            {/* 36 Precision Astrological Ticks + 4 Cardinal Diamonds */}
            {ASTROLABE_TICKS.map((tick) => {
              const angle = (tick * 10 * Math.PI) / 180;
              const isCardinal = tick % 9 === 0;
              const isMajor = tick % 3 === 0;
              const r1 = isCardinal ? 86 : isMajor ? 89 : 91;
              const r2 = 94;
              return (
                <line
                  key={tick}
                  x1={98 + Math.cos(angle) * r1}
                  y1={98 + Math.sin(angle) * r1}
                  x2={98 + Math.cos(angle) * r2}
                  y2={98 + Math.sin(angle) * r2}
                  stroke={isCardinal ? '#6D3DF5' : isMajor ? '#38AEFF' : '#94A3B8'}
                  strokeOpacity={isCardinal ? 0.72 : isMajor ? 0.5 : 0.34}
                  strokeWidth={isCardinal ? 1.7 : isMajor ? 1.15 : 0.85}
                  strokeLinecap="round"
                />
              );
            })}
          </svg>

          {/* Inner Counter-Rotating Mystic Octagram & Runic Arcs */}
          <svg
            aria-hidden="true"
            viewBox="0 0 152 152"
            className="orias-astrolabe-ring-inner"
            style={{ transform: `rotate(${-dialRotationDeg * 0.72}deg)` }}
          >
            <circle
              cx="76"
              cy="76"
              r="62"
              fill="none"
              stroke="#7C4DFF"
              strokeOpacity="0.28"
              strokeWidth="1.1"
              strokeDasharray="10 7"
            />
            {/* Dual Interlocking Sacred Squares (Octagram Seal) */}
            <rect
              x="29"
              y="29"
              width="94"
              height="94"
              rx="4"
              fill="none"
              stroke="#7C4DFF"
              strokeOpacity="0.2"
              strokeWidth="0.95"
            />
            <rect
              x="29"
              y="29"
              width="94"
              height="94"
              rx="4"
              fill="none"
              stroke="#38AEFF"
              strokeOpacity="0.24"
              strokeWidth="0.95"
              transform="rotate(45 76 76)"
            />
            {/* Inner Runic Arc Highlight */}
            <circle
              cx="76"
              cy="76"
              r="53"
              fill="none"
              stroke="#FFD426"
              strokeOpacity="0.45"
              strokeWidth="1.2"
              strokeDasharray="18 28"
            />
          </svg>

          {/* Portal Warp Shockwave Ring, Starlight Flash & 6 Radiating Sparks on Summon */}
          {castTick > 0 && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[96px] h-[96px] z-30"
            >
              <span key={`p-ring-${castTick}`} className="orias-portal-warp-ring" />
              <span key={`p-flash-${castTick}`} className="orias-portal-warp-flash" />
              {PORTAL_SPARK_VECTORS.map((vec, i) => (
                <span
                  key={`p-sp-${i}-${castTick}`}
                  className="orias-astrolabe-spark"
                  style={{ '--sx': vec.sx, '--sy': vec.sy } as CSSProperties}
                >
                  <NavStarSparkle
                    size={vec.size}
                    color={vec.ice ? '#93D2FF' : '#FFD426'}
                    stroke={vec.ice ? '#38AEFF' : '#D97706'}
                  />
                </span>
              ))}
            </div>
          )}

          {/* Orbiting Realm Satellites (Max 6 Slots — Active Group Lives Inside Center Portal!) */}
          <div
            className="orias-astrolabe-orbit z-20"
            style={{ transform: `rotate(${dialRotationDeg}deg)` }}
          >
            {visibleOrbitGroups.map((group, idx) => {
              const hasActivePage = group.items.some((i) => i.id === activeId);
              const thetaDeg = idx * (360 / visibleOrbitGroups.length) - 90;
              const thetaRad = (thetaDeg * Math.PI) / 180;
              const x = Math.round(Math.cos(thetaRad) * ASTROLABE_ORBIT_RADIUS * 10) / 10;
              const y = Math.round(Math.sin(thetaRad) * ASTROLABE_ORBIT_RADIUS * 10) / 10;
              const iconId = group.iconId ?? group.items[0]?.iconId ?? 'spark-prism';
              const spinDir: -1 | 1 = x >= 0 ? -1 : 1;

              return (
                <div
                  key={group.id}
                  className="orias-astrolabe-node-wrap"
                  style={{ transform: `translate3d(${x}px, ${y}px, 0)` }}
                >
                  <div
                    className="orias-astrolabe-node-upright"
                    style={{ transform: `rotate(${-dialRotationDeg}deg)` }}
                  >
                    <button
                      type="button"
                      aria-label={`Summon ${group.title} (${group.items.length})`}
                      data-testid={`nav-astrolabe-node-${group.id}`}
                      data-has-active={hasActivePage ? 'true' : 'false'}
                      onClick={(e) => {
                        e.stopPropagation();
                        summonRealmToPortal(group.id, spinDir);
                      }}
                      onMouseEnter={(e) =>
                        handleOrbitNodePointerEnter(group, hasActivePage, e.currentTarget)
                      }
                      onFocus={(e) =>
                        handleOrbitNodePointerEnter(group, hasActivePage, e.currentTarget)
                      }
                      onMouseLeave={() => setTooltip(null)}
                      onBlur={() => setTooltip(null)}
                      className="orias-astrolabe-node"
                    >
                      <OriasAnimatedIcon
                        iconId={iconId}
                        size={19}
                        variant={hasActivePage ? 'duotone-ice' : 'duotone-purple'}
                        active={hasActivePage}
                        burstKey={bursts[`astrolabe-${group.id}`] ?? 0}
                        compact
                      />
                      {hasActivePage && (
                        <span
                          aria-hidden="true"
                          className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#FFD426] ring-2 ring-white shadow-xs"
                        />
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CENTER LIVING DIMENSIONAL VORTEX PORTAL — Houses the Active Group! */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openConstellationDeck(e.currentTarget);
            }}
            data-testid="nav-astrolabe-portal-core"
            aria-expanded={constellationOpen}
            aria-label={activeGroup.title}
            title={activeGroup.title}
            className="orias-portal-vortex"
          >
            <span className="orias-portal-vortex-clip" aria-hidden="true">
              <span className="orias-portal-swirl-a" />
              <span className="orias-portal-swirl-b" />
              <span className="orias-portal-horizon" />
            </span>
            <span className="orias-portal-core-glow" aria-hidden="true" />
            <span className="orias-portal-active-icon">
              <span
                key={`portal-emerge-${activeGroup.id}-${castTick}`}
                className={castTick > 0 ? 'orias-portal-emerge' : 'inline-flex'}
              >
                <OriasAnimatedIcon
                  iconId={activeIconId}
                  size={38}
                  variant="duotone-ice"
                  active
                  burstKey={bursts[`astrolabe-${activeGroup.id}`] ?? 0}
                  compact
                />
              </span>
            </span>
          </button>
        </div>

        {/* Pure Static Active Group Label (Non-Clickable, No Star, No Realm Text) */}
        <div className="mt-2 px-0.5 space-y-2">
          <div
            data-testid="nav-astrolabe-core"
            className="orias-portal-nameplate w-full px-3 py-1.5 flex items-center justify-center text-center"
          >
            <span className="font-display text-[12.5px] font-extrabold text-[#1A1429] truncate">
              {activeGroup.title}
            </span>
          </div>

          {/* Glowing Dimensional Rift Horizon */}
          <div key={`rift-${castTick}`} aria-hidden="true" className="orias-astrolabe-rift w-full" />
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop Side Navigation — 3D Full-HD Sculpted Crystal Prism Tablet + Comet Ribbon Glide */}
      <aside
        ref={asideRef}
        data-testid="side-navigation"
        data-collapsed={railCollapsed ? 'true' : 'false'}
        data-grouped={isGrouped ? 'true' : 'false'}
        onMouseMove={(e) => {
          const asideEl = asideRef.current;
          const sheenEl = glassSheenRef.current;
          if (!asideEl || !sheenEl) return;
          const rect = asideEl.getBoundingClientRect();
          const gx = Math.round(e.clientX - rect.left);
          const gy = Math.round(e.clientY - rect.top);
          sheenEl.style.background = `radial-gradient(180px circle at ${gx}px ${gy}px, rgba(255,255,255,0.72) 0%, rgba(236,230,255,0.22) 45%, rgba(255,255,255,0) 76%)`;
          sheenEl.style.opacity = '1';
        }}
        onMouseLeave={() => {
          if (glassSheenRef.current) {
            glassSheenRef.current.style.opacity = '0';
          }
        }}
        className={`orias-sidebar-prism ${
          embedded
            ? 'block relative h-full'
            : 'hidden lg:block sticky top-2.5 my-2.5 ml-2.5 h-[calc(100vh-20px)]'
        } shrink-0 overflow-hidden transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          railCollapsed ? 'w-[68px]' : 'w-[256px]'
        } ${className}`}
      >
        {/* Crisp 3D Beveled Top Crystal Crown Highlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-[2px] left-5 right-5 h-[3px] rounded-full bg-gradient-to-r from-white/30 via-white/95 to-white/30 z-20"
        />

        {/* Interactive Optical 3D Glass Surface Glaze Following Cursor */}
        <span
          ref={glassSheenRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[22px] opacity-0 transition-opacity duration-300 z-0"
        />

        {/* Glowing Orias Gradient Edge Rail Sweep on Fold/Unfold */}
        {railPulseKey > 0 && (
          <span
            key={`rail-glow-${railPulseKey}`}
            aria-hidden="true"
            className="orias-rail-glow pointer-events-none absolute top-4 right-0 bottom-4 w-[3px] rounded-full z-30"
          />
        )}

        <div className="relative z-10 flex flex-col h-full">
          {/* Header with Locked 3D Crystal Brand Gem + Sculpted Toggle */}
          <div className="relative shrink-0 h-16">
            <button
              type="button"
              onClick={brand.onClick}
              tabIndex={railCollapsed ? -1 : 0}
              aria-hidden={railCollapsed ? true : undefined}
              aria-label={brand.ariaLabel ?? brand.title}
              className={`group absolute left-[20px] top-[18px] inline-flex items-center gap-2.5 font-display text-lg font-extrabold tracking-[-0.03em] text-[#1A1429] active:scale-[0.98] transition-transform whitespace-nowrap ${
                railCollapsed ? 'pointer-events-none' : 'cursor-pointer'
              }`}
            >
              <span
                className={`inline-flex items-center justify-center transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  railCollapsed && brandSlotHovered
                    ? 'opacity-0 scale-75 -rotate-12'
                    : 'opacity-100 scale-100 rotate-0'
                }`}
              >
                {renderBrandGem('desktop')}
              </span>
              <span
                className={`transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  railCollapsed
                    ? 'opacity-0 -translate-x-2 pointer-events-none'
                    : 'opacity-100 translate-x-0 delay-75'
                }`}
              >
                {brand.title}
              </span>
            </button>

            {/* Cardless Arrow Toggle */}
            {(() => {
              const arrowVisible = !railCollapsed || brandSlotHovered;
              const tuckTransition =
                isTucking && !arrowVisible
                  ? 'left 320ms cubic-bezier(0.22, 1, 0.36, 1), opacity 170ms ease 110ms, transform 220ms cubic-bezier(0.22, 1, 0.36, 1) 90ms, color 150ms ease'
                  : 'left 320ms cubic-bezier(0.22, 1, 0.36, 1), opacity 170ms ease, transform 230ms cubic-bezier(0.34, 1.4, 0.64, 1), color 150ms ease';

              return (
                <button
                  type="button"
                  onClick={handleToggleCollapse}
                  onMouseEnter={() => {
                    if (railCollapsed) setBrandSlotHovered(true);
                  }}
                  onMouseLeave={() => setBrandSlotHovered(false)}
                  onFocus={() => {
                    if (railCollapsed) setBrandSlotHovered(true);
                  }}
                  onBlur={() => setBrandSlotHovered(false)}
                  aria-label={railCollapsed ? expandLabel : collapseLabel}
                  title={railCollapsed ? expandLabel : collapseLabel}
                  data-testid={
                    railCollapsed ? 'sidebar-expand-btn' : 'sidebar-collapse-btn'
                  }
                  data-arrow-direction={railCollapsed ? 'expand' : 'collapse'}
                  style={{
                    left: railCollapsed ? '18px' : '212px',
                    top: '16px',
                    opacity: arrowVisible ? 1 : 0,
                    transform: arrowVisible ? 'scale(1)' : 'scale(0.72)',
                    transition: tuckTransition,
                  }}
                  className="absolute z-20 w-8 h-8 inline-flex items-center justify-center rounded-[11px] text-[#545A6E] hover:text-[#5227CC] hover:bg-white/90 hover:shadow-[0_2.5px_0_rgba(196,184,240,0.68),0_6px_12px_-6px_rgba(82,39,204,0.26),inset_0_1px_0_#FFFFFF] cursor-pointer will-change-transform"
                >
                  <span
                    style={{
                      transform: railCollapsed ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 340ms cubic-bezier(0.34, 1.4, 0.64, 1)',
                    }}
                    className="inline-flex items-center justify-center will-change-transform"
                  >
                    <OriasAnimatedIcon
                      iconId="arrow-left"
                      size={18}
                      strokeWidth={1.85}
                      variant="duotone-purple"
                      burstKey={bursts['rail-toggle'] ?? 0}
                      compact
                    />
                  </span>
                </button>
              );
            })()}

            {/* Subtle 3D Etched Crystal Hairline Beneath Header */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 inset-x-4 h-[1.5px] bg-gradient-to-r from-transparent via-[#D8CEF9]/85 to-transparent shadow-[0_1px_0_rgba(255,255,255,0.95)]"
            />
          </div>

          {/* Arcane Astrolabe Dial (Rotating Wizard Realm Compass — Grouped Mode Only) */}
          {isGrouped && renderDesktopAstrolabeDial()}

          {/* Unified Seamless Navigation List with True Mask Edge Fades & Rodless Edge Energy Scrollbar */}
          <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden">
            <nav
              ref={navRef}
              onScroll={updateNavFades}
              onMouseLeave={() => {
                setHoverGhost((g) => ({ ...g, visible: false }));
                setHoveredOrderIdx(null);
                setTooltip(null);
              }}
              aria-label={desktopAriaLabel}
              style={
                hasTopFade || hasBottomFade
                  ? {
                      WebkitMaskImage: `linear-gradient(180deg, ${
                        hasTopFade ? 'transparent 0%, black 22px' : 'black 0%'
                      }, ${
                        hasBottomFade
                          ? 'black calc(100% - 22px), transparent 100%'
                          : 'black 100%'
                      })`,
                      maskImage: `linear-gradient(180deg, ${
                        hasTopFade ? 'transparent 0%, black 22px' : 'black 0%'
                      }, ${
                        hasBottomFade
                          ? 'black calc(100% - 22px), transparent 100%'
                          : 'black 100%'
                      })`,
                    }
                  : undefined
              }
              className="relative flex-1 orias-scroll-hidden overflow-y-auto overflow-x-hidden py-3 px-3"
            >
              {/* Magnetic Hover Ghost Pill (Glides smoothly under cursor between items) */}
              <div
                aria-hidden="true"
                data-testid="sidebar-hover-ghost"
                style={{
                  transform: `translate3d(0, ${hoverGhost.top}px, 0)`,
                  height: `${hoverGhost.height}px`,
                  opacity: hoverGhost.visible ? 1 : 0,
                  transition:
                    'transform 220ms cubic-bezier(0.22, 1, 0.36, 1), height 200ms cubic-bezier(0.22, 1, 0.36, 1), opacity 160ms ease',
                }}
                className="orias-nav-hover-ghost absolute top-0 left-3 right-3 z-0 will-change-transform"
              />

              {/* Floating 3D Sculpted Active Crystal Keycap Pill (Comet Ribbon Glide) */}
              {pill.ready && (
                <div
                  aria-hidden="true"
                  data-testid="sidebar-active-pill"
                  data-phase={pill.phase}
                  data-land-tick={landTick}
                  style={{
                    transform: `translate3d(0, ${pill.top}px, 0) scaleX(${pill.scaleX})`,
                    height: `${pill.height}px`,
                    opacity: activeItemVisible ? 1 : 0,
                    transition:
                      pill.durationMs > 0
                        ? `transform ${pill.durationMs}ms ${pill.easing}, height ${pill.durationMs}ms ${pill.easing}, opacity 180ms ease, box-shadow 220ms ease`
                        : 'opacity 180ms ease',
                  }}
                  className={`orias-nav-comet-pill pointer-events-none absolute top-0 left-3 right-3 z-0 overflow-hidden will-change-transform ${
                    isGliding ? 'orias-nav-comet-gliding' : ''
                  }`}
                >
                  {/* Crisp 3D Glass Top Specular Highlight Inside Active Keycap */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[2px] left-3 right-3 h-[3px] rounded-full bg-gradient-to-r from-white/40 via-white/95 to-white/40"
                  />
                  {landTick > 0 && (
                    <span
                      key={`comet-shimmer-${landTick}`}
                      className="orias-nav-comet-shimmer pointer-events-none absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/80 to-transparent"
                    />
                  )}
                </div>
              )}

              {isGrouped && activeGroup ? (
                <ul className="relative z-10 space-y-1.5" data-testid={`nav-realm-items-${activeGroup.id}`}>
                  {activeGroup.items.map((item, orderIdx) =>
                    renderDesktopNavItem(item, orderIdx, {
                      vortexTick: castTick,
                      realmId: activeGroup.id,
                    })
                  )}
                </ul>
              ) : (
                <ul className="relative z-10 space-y-1.5">
                  {items.map((item, orderIdx) => renderDesktopNavItem(item, orderIdx))}
                </ul>
              )}
            </nav>

            <OriasEdgeEnergyOverlay
              scrollRef={navRef}
              orientation="vertical"
              depKey={`${items.length}-${activeGroup?.id ?? 'flat'}-${activeGroup?.items.length ?? 0}`}
              edgeInset={8}
            />
          </div>

          {footer && (
            <div
              className={`shrink-0 px-3 pb-3 transition-opacity duration-200 ${
                railCollapsed ? 'opacity-0 pointer-events-none h-0 overflow-hidden pb-0' : 'opacity-100'
              }`}
            >
              {footer}
            </div>
          )}
        </div>
      </aside>

      {/* Floating Crystal Tooltip & Astral Constellation Deck portaled to document.body */}
      {typeof document !== 'undefined' &&
        tooltip &&
        !constellationOpen &&
        createPortal(
          <div
            role="tooltip"
            data-testid="sidebar-collapsed-tooltip"
            style={{
              position: 'fixed',
              left: `${tooltip.x}px`,
              top: `${tooltip.y}px`,
              zIndex: 80,
            }}
            className="orias-nav-crystal-tooltip pointer-events-none px-3 py-1.5 flex items-center gap-2 whitespace-nowrap"
          >
            <NavStarSparkle size={10} />
            <div className="flex flex-col">
              <span className="font-display text-xs font-bold text-[#1A1429] leading-tight">
                {tooltip.label}
              </span>
              {tooltip.sublabel && (
                <span className="text-[10px] font-medium text-[#6D3DF5] leading-tight">
                  {tooltip.sublabel}
                </span>
              )}
            </div>
            {tooltip.badge !== undefined && (
              <span className="text-[10px] font-mono font-bold text-[#5227CC] bg-[#EFEAFE] px-1.5 py-0.5 rounded-full">
                {tooltip.badge}
              </span>
            )}
          </div>,
          document.body
        )}

      {/* Floating All-Groups Portal Deck (Headerless, Expanding OriasSearchBar, Border Only on Active, Count Badges) */}
      {typeof document !== 'undefined' &&
        isGrouped &&
        constellationOpen &&
        activeGroup &&
        createPortal(
          <div
            ref={constellationRef}
            role="dialog"
            aria-label="All navigation groups"
            data-testid="nav-constellation-deck"
            style={{
              position: 'fixed',
              left: `${constellationAnchor.left}px`,
              top: `${constellationAnchor.top}px`,
              width: groupList.length > 6 ? '332px' : '288px',
              maxWidth: 'calc(100vw - 32px)',
              zIndex: 90,
            }}
            className="orias-constellation-deck p-3 space-y-2.5"
          >
            {/* Top-Right Expanding OriasSearchBar (Replaces Header Title, Close X, and Static Input) */}
            <div className="flex items-center justify-end">
              <OriasSearchBar
                value={constellationQuery}
                onChange={setConstellationQuery}
                expanded={constellationSearchExpanded}
                onExpandedChange={setConstellationSearchExpanded}
                expandDirection="left"
                size="sm"
                expandedWidthClass="w-full"
                placeholder="Search..."
                testId="nav-constellation-search"
                className="w-full"
              />
            </div>

            <OriasScrollArea
              surface="inset"
              edgeInset={6}
              depKey={filteredConstellationGroups.length}
              viewportClassName={`grid ${
                groupList.length > 6 ? 'grid-cols-3' : 'grid-cols-2'
              } gap-1.5 max-h-[296px] p-0.5`}
            >
              {filteredConstellationGroups.map((group) => {
                const isCurrentPortal = group.id === activeGroup.id;
                const hasActivePage = group.items.some((i) => i.id === activeId);
                const iconId = group.iconId ?? group.items[0]?.iconId ?? 'spark-prism';
                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => summonRealmToPortal(group.id, 1)}
                    data-testid={`nav-constellation-card-${group.id}`}
                    data-active-portal={isCurrentPortal ? 'true' : 'false'}
                    className={`relative px-2 py-2.5 rounded-[14px] flex flex-col items-center text-center gap-1.5 transition-all duration-200 cursor-pointer active:scale-95 ${
                      isCurrentPortal
                        ? 'bg-gradient-to-br from-[#EFEAFE] via-[#E8F4FF] to-[#FFF9DB] border border-[#7C4DFF] shadow-[0_6px_16px_-8px_rgba(82,39,204,0.4)]'
                        : 'bg-transparent border border-transparent hover:bg-[#EFEAFE]/55 hover:-translate-y-0.5'
                    }`}
                  >
                    <span className="relative inline-flex items-center justify-center">
                      <OriasAnimatedIcon
                        iconId={iconId}
                        size={26}
                        variant={isCurrentPortal || hasActivePage ? 'duotone-ice' : 'duotone-purple'}
                        active={isCurrentPortal}
                        compact
                      />
                    </span>
                    <span className="font-display text-[11px] font-bold text-[#1A1429] leading-tight line-clamp-1">
                      {group.title}
                    </span>
                    {/* Numeric Count Badge (Zero Text Suffix) */}
                    <span
                      data-testid={`nav-constellation-badge-${group.id}`}
                      className={`absolute top-1.5 right-1.5 min-w-[18px] h-[18px] px-1 rounded-full inline-flex items-center justify-center font-mono text-[9.5px] font-extrabold leading-none ${
                        hasActivePage
                          ? 'bg-[#FFD426] text-[#1A1429] shadow-[0_2px_6px_-2px_rgba(217,119,6,0.55)]'
                          : isCurrentPortal
                            ? 'bg-[#5227CC] text-white'
                            : 'bg-[#EFEAFE] text-[#5227CC]'
                      }`}
                    >
                      {group.items.length}
                    </span>
                  </button>
                );
              })}
              {filteredConstellationGroups.length === 0 && (
                <p className="col-span-full py-5 text-center text-xs text-[#64748B]">
                  No match for &quot;{constellationQuery}&quot;
                </p>
              )}
            </OriasScrollArea>
          </div>,
          document.body
        )}

      {/* Mobile Side Navigation — Floating Enchanted Crystal Sheet with Diagonal Bloom */}
      {mobileRendered && (
        <div
          data-testid="mobile-nav-backdrop"
          data-state={mobileClosing ? 'closing' : 'open'}
          className={`lg:hidden fixed inset-0 z-50 flex p-2.5 bg-[#1A1429]/48 backdrop-blur-xs ${
            mobileClosing ? 'orias-mobile-backdrop-out' : 'orias-mobile-backdrop-in'
          }`}
          onClick={() => onCloseMobile?.()}
        >
          <aside
            data-testid="mobile-side-navigation"
            data-state={mobileClosing ? 'closing' : 'open'}
            className={`orias-mobile-sheet-prism relative w-[284px] max-w-[86vw] h-full overflow-hidden ${
              mobileClosing ? 'orias-mobile-fold' : 'orias-mobile-unfold'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {!mobileClosing && (
              <span
                aria-hidden="true"
                className="orias-mobile-prism-edge pointer-events-none absolute top-5 right-0 bottom-5 w-[3px] rounded-full z-20"
              />
            )}

            <div className="flex flex-col h-full">
              <div className="h-16 px-4 flex items-center shrink-0">
                <button
                  type="button"
                  onClick={brand.onClick}
                  aria-label={brand.ariaLabel ?? brand.title}
                  className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-[-0.03em] text-[#1A1429] whitespace-nowrap cursor-pointer"
                >
                  {renderBrandGem('mobile')}
                  <span>{brand.title}</span>
                  <span aria-hidden="true" className="orias-nav-star-land inline-flex ml-0.5">
                    <NavStarSparkle size={10} />
                  </span>
                </button>
              </div>

              {/* Mobile Dimensional Portal Header + Horizontally Scrollable Realm Ribbon */}
              {isGrouped && activeGroup && (
                <div className="shrink-0 px-3 pb-2 space-y-2">
                  <div className="flex items-center gap-2.5 overflow-x-auto orias-scroll-hidden py-1 px-0.5">
                    {groupList.map((group) => {
                      const isSelected = group.id === activeGroup.id;
                      const hasActivePage = group.items.some((i) => i.id === activeId);
                      const iconId = group.iconId ?? group.items[0]?.iconId ?? 'spark-prism';
                      return (
                        <button
                          key={group.id}
                          type="button"
                          onClick={() => summonRealmToPortal(group.id, 1)}
                          aria-label={group.title}
                          data-selected={isSelected ? 'true' : 'false'}
                          className={
                            isSelected
                              ? 'orias-portal-vortex shrink-0 !w-10 !h-10'
                              : 'orias-astrolabe-node relative shrink-0 !w-9 !h-9'
                          }
                        >
                          {isSelected && (
                            <span className="orias-portal-vortex-clip" aria-hidden="true">
                              <span className="orias-portal-swirl-a" />
                              <span className="orias-portal-swirl-b" />
                            </span>
                          )}
                          <span className={isSelected ? 'relative z-10' : undefined}>
                            <OriasAnimatedIcon
                              iconId={iconId}
                              size={isSelected ? 20 : 18}
                              variant={isSelected ? 'duotone-ice' : 'duotone-purple'}
                              active={isSelected}
                              burstKey={bursts[`astrolabe-${group.id}`] ?? 0}
                              compact
                            />
                          </span>
                          {!isSelected && hasActivePage && (
                            <span
                              aria-hidden="true"
                              className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#FFD426] ring-2 ring-white"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex items-center justify-between px-1">
                    <span className="font-display text-xs font-extrabold text-[#5227CC]">
                      {activeGroup.title}
                    </span>
                    <span className="min-w-[18px] h-[18px] px-1.5 rounded-full bg-[#EFEAFE] inline-flex items-center justify-center font-mono text-[10px] font-bold text-[#5227CC]">
                      {activeGroup.items.length}
                    </span>
                  </div>
                  <div key={`m-rift-${castTick}`} aria-hidden="true" className="orias-astrolabe-rift w-full" />
                </div>
              )}

              <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden">
                <nav
                  ref={mobileNavRef}
                  aria-label={mobileAriaLabel}
                  className="flex-1 orias-scroll-hidden overflow-y-auto py-3 px-3"
                >
                  {isGrouped && activeGroup ? (
                    <ul className="space-y-1.5">
                      {activeGroup.items.map((item, orderIdx) => {
                        const isActive = item.id === activeId;
                        const displayLabel = item.shortLabel ?? item.label;
                        return (
                          <li
                            key={`${activeGroup.id}-${item.id}-mv${castTick}`}
                            style={
                              castTick > 0
                                ? { animationDelay: `${orderIdx * 45}ms` }
                                : undefined
                            }
                            className={castTick > 0 ? 'orias-vortex-item-in' : undefined}
                          >
                            <button
                              type="button"
                              onClick={() => handleSelectItem(item.id)}
                              aria-current={isActive ? 'page' : undefined}
                              className={`w-full px-3 py-2.5 rounded-[13px] text-left text-sm flex items-center justify-between gap-2 whitespace-nowrap transition-all duration-150 active:scale-[0.985] cursor-pointer ${
                                isActive
                                  ? 'orias-nav-active font-semibold'
                                  : 'text-[#545A6E] font-medium border border-transparent hover:bg-[#EFEAFE]/55 hover:text-[#1A1429]'
                              }`}
                            >
                              <span className="inline-flex items-center gap-2.5 min-w-0">
                                {item.icon ? (
                                  item.icon
                                ) : (
                                  <OriasAnimatedIcon
                                    iconId={item.iconId ?? 'spark-prism'}
                                    size={19}
                                    variant={isActive ? 'duotone-ice' : 'duotone-purple'}
                                    active={isActive}
                                    burstKey={bursts[`nav-${item.id}`] ?? 0}
                                    compact
                                  />
                                )}
                                <span className="truncate">{displayLabel}</span>
                              </span>
                              {isActive ? (
                                <NavStarSparkle size={13} />
                              ) : item.badge !== undefined ? (
                                <span className="text-[10px] font-mono font-semibold text-[#5227CC] bg-[#EFEAFE] px-1.5 py-0.5 rounded-[7px] shrink-0">
                                  {item.badge}
                                </span>
                              ) : null}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  ) : (
                    <ul className="space-y-1.5">
                      {items.map((item, orderIdx) => {
                        const isActive = item.id === activeId;
                        const displayLabel = item.shortLabel ?? item.label;
                        const delayMs = 60 + orderIdx * 24;

                        return (
                          <li
                            key={item.id}
                            style={
                              !mobileClosing
                                ? { animationDelay: `${delayMs}ms` }
                                : undefined
                            }
                            className={!mobileClosing ? 'orias-mobile-item-in' : undefined}
                          >
                            <button
                              type="button"
                              onClick={() => handleSelectItem(item.id)}
                              aria-current={isActive ? 'page' : undefined}
                              className={`w-full px-3 py-2.5 rounded-[13px] text-left text-sm flex items-center justify-between gap-2 whitespace-nowrap transition-all duration-150 active:scale-[0.985] cursor-pointer ${
                                isActive
                                  ? 'orias-nav-active font-semibold'
                                  : 'text-[#545A6E] font-medium border border-transparent hover:bg-[#EFEAFE]/55 hover:text-[#1A1429]'
                              }`}
                            >
                              <span className="inline-flex items-center gap-2.5 min-w-0">
                                {item.icon ? (
                                  item.icon
                                ) : (
                                  <OriasAnimatedIcon
                                    iconId={item.iconId ?? 'spark-prism'}
                                    size={19}
                                    strokeWidth={1.75}
                                    variant={isActive ? 'duotone-ice' : 'duotone-purple'}
                                    active={isActive}
                                    burstKey={bursts[`nav-${item.id}`] ?? 0}
                                    compact
                                  />
                                )}
                                <span className="truncate">{displayLabel}</span>
                              </span>
                              {isActive ? (
                                <span
                                  aria-hidden="true"
                                  className="orias-nav-star-land inline-flex items-center justify-center shrink-0"
                                >
                                  <NavStarSparkle size={13} />
                                </span>
                              ) : item.badge !== undefined ? (
                                <span className="text-[10px] font-mono font-semibold text-[#5227CC] bg-[#EFEAFE] px-1.5 py-0.5 rounded-[7px] shrink-0">
                                  {item.badge}
                                </span>
                              ) : null}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </nav>

                <OriasEdgeEnergyOverlay
                  scrollRef={mobileNavRef}
                  orientation="vertical"
                  depKey={`${items.length}-${activeGroup?.id ?? 'flat'}`}
                  edgeInset={8}
                />
              </div>

              {(mobileFooter ?? footer) && (
                <div className="shrink-0 px-3 pb-3">{mobileFooter ?? footer}</div>
              )}
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
