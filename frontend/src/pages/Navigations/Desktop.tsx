import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasButton,
  OriasPlaygroundCard,
  OriasSideNavigation,
  type OriasSideNavGroup,
  type OriasSideNavItem,
} from '@orias/ui';

const DESKTOP_ITEMS: readonly OriasSideNavItem[] = [
  { id: 'home', label: 'Home', iconId: 'home' },
  { id: 'colors', label: 'Colors', iconId: 'palette' },
  { id: 'icons', label: 'Icons', iconId: 'shapes', badge: 166 },
  { id: 'navigation', label: 'Navigation', iconId: 'sidebar' },
  { id: 'dropdown', label: 'Dropdown', iconId: 'dropdown-prism' },
];

const WIZARD_GROUPS: readonly OriasSideNavGroup[] = [
  {
    id: 'foundations',
    title: 'Foundations',
    iconId: 'home',
    defaultOpen: true,
    items: [
      { id: 'gr-home', label: 'Sanctum Home', iconId: 'home' },
      { id: 'gr-colors', label: 'Prism Palette', iconId: 'palette' },
      { id: 'gr-icons', label: 'Clay Icons', iconId: 'shapes', badge: 166 },
    ],
  },
  {
    id: 'arcane-craft',
    title: 'Arcane Craft',
    iconId: 'wand',
    items: [
      { id: 'gr-spells', label: 'Spell Effects', iconId: 'wand' },
      { id: 'gr-motion', label: 'Levitation', iconId: 'spark-prism' },
      { id: 'gr-cards', label: 'Grimoire Cards', iconId: 'cards-stack' },
    ],
  },
  {
    id: 'astral-tools',
    title: 'Astral Tools',
    iconId: 'astrology',
    items: [
      { id: 'gr-astro', label: 'Astrology Chart', iconId: 'astrology' },
      { id: 'gr-bazi', label: 'BaZi Pillars', iconId: 'bazi' },
      { id: 'gr-vault', label: 'Crystal Vault', iconId: 'crystal', badge: 'New' },
    ],
  },
  {
    id: 'sanctum',
    title: 'Sanctum',
    iconId: 'shield',
    items: [
      { id: 'gr-ward', label: 'Ward Shield', iconId: 'shield' },
      { id: 'gr-lock', label: 'Rune Lock', iconId: 'lock' },
      { id: 'gr-bio', label: 'Biometric Seal', iconId: 'fingerprint' },
    ],
  },
  {
    id: 'alchemy',
    title: 'Alchemy',
    iconId: 'flame',
    items: [
      { id: 'gr-forge', label: 'Ember Forge', iconId: 'flame' },
      { id: 'gr-surge', label: 'Arcane Surge', iconId: 'bolt' },
      { id: 'gr-orb', label: 'Ether Lantern', iconId: 'magic-orb' },
    ],
  },
  {
    id: 'grimoire',
    title: 'Grimoire',
    iconId: 'book-open',
    items: [
      { id: 'gr-tome', label: 'Spell Tome', iconId: 'book-open' },
      { id: 'gr-academy', label: 'Arcane Academy', iconId: 'graduation-cap' },
      { id: 'gr-notes', label: 'Rune Scroll', iconId: 'note' },
    ],
  },
  {
    id: 'treasury',
    title: 'Treasury',
    iconId: 'coins',
    items: [
      { id: 'gr-coins', label: 'Starlight Coins', iconId: 'coins' },
      { id: 'gr-wallet', label: 'Crystal Wallet', iconId: 'wallet' },
      { id: 'gr-shop', label: 'Artifact Shop', iconId: 'store' },
    ],
  },
  {
    id: 'celestial',
    title: 'Celestial',
    iconId: 'moon',
    items: [
      { id: 'gr-lunar', label: 'Lunar Phase', iconId: 'moon' },
      { id: 'gr-solar', label: 'Solar Crown', iconId: 'sun' },
      { id: 'gr-stars', label: 'Star Atlas', iconId: 'stars' },
    ],
  },
  {
    id: 'arcane-ops',
    title: 'Arcane Ops',
    iconId: 'terminal',
    items: [
      { id: 'gr-cli', label: 'Rune Terminal', iconId: 'terminal' },
      { id: 'gr-vault-db', label: 'Mana Vault', iconId: 'database' },
      { id: 'gr-config', label: 'Sanctum Config', iconId: 'settings' },
    ],
  },
];

const DESKTOP_CODE_TABS = [
  {
    id: 'grouped',
    label: 'Arcane Portal Sidebar',
    title: 'OriasSideNavigation — Arcane Portal Astrolabe Groups',
    code: `import { useState } from 'react';
import { OriasSideNavigation, type OriasSideNavGroup } from '@bayuharlanpriangga/orias-ui';

const GROUPS: OriasSideNavGroup[] = [
  {
    id: 'foundations',
    title: 'Foundations',
    iconId: 'home',
    items: [
      { id: 'home', label: 'Sanctum Home', iconId: 'home' },
      { id: 'colors', label: 'Prism Palette', iconId: 'palette' },
      { id: 'icons', label: 'Clay Icons', iconId: 'shapes', badge: 166 },
    ],
  },
  {
    id: 'arcane-craft',
    title: 'Arcane Craft',
    iconId: 'wand',
    items: [
      { id: 'spells', label: 'Spell Effects', iconId: 'wand' },
      { id: 'motion', label: 'Levitation', iconId: 'spark-prism' },
    ],
  },
];

export function WizardPortalSidebar() {
  const [activeId, setActiveId] = useState('home');

  return (
    <OriasSideNavigation
      groups={GROUPS}
      activeId={activeId}
      onSelect={setActiveId}
      brand={{ title: 'Grimoire', onClick: () => setActiveId('home') }}
    />
  );
}`,
  },
  {
    id: 'flat',
    label: 'Flat Side Navigation',
    title: 'OriasSideNavigation — Standard Flat Rail',
    code: `import { useState } from 'react';
import { OriasSideNavigation } from '@bayuharlanpriangga/orias-ui';

export function StandardSidebar() {
  const [activeId, setActiveId] = useState('navigation');

  return (
    <OriasSideNavigation
      items={[
        { id: 'home', label: 'Home', iconId: 'home' },
        { id: 'colors', label: 'Colors', iconId: 'palette' },
        { id: 'icons', label: 'Icons', iconId: 'shapes', badge: 166 },
        { id: 'navigation', label: 'Navigation', iconId: 'sidebar' },
      ]}
      activeId={activeId}
      onSelect={setActiveId}
    />
  );
}`,
  },
  {
    id: 'desktop',
    label: 'OriasFloatingHeader',
    title: 'OriasFloatingHeader — Header Melayang Tanpa Pembatas + Grimoire 3D',
    code: `import { OriasFloatingHeader } from '@bayuharlanpriangga/orias-ui';

export function AppHeader({ scrollProgress }: { scrollProgress: number }) {
  return (
    <OriasFloatingHeader
      position="absolute"
      scrollProgress={scrollProgress}
      onGrimoireClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      left={
        <button className="orias-dropdown-trigger px-3 py-1.5 text-xs font-bold">
          Navigation ▾
        </button>
      }
    />
  );
}`,
  },
] as const;

export function Desktop() {
  const [flatCollapsed, setFlatCollapsed] = useState(false);
  const [activeFlat, setActiveFlat] = useState<string>('navigation');

  const [groupCollapsed, setGroupCollapsed] = useState(false);
  const [activeGrouped, setActiveGrouped] = useState<string>('gr-home');

  return (
    <div className="space-y-10" data-testid="navigations-subpage-desktop">
      {/* 01. Standard Flat Desktop Navigation */}
      <OriasPlaygroundCard
        title="01. Desktop Navigation"
        testId="nav-desktop-section"
        padding="md"
        headerAction={
          <OriasButton
            variant="outline"
            size="sm"
            iconId="sidebar"
            onClick={() => setFlatCollapsed((c) => !c)}
            aria-label={flatCollapsed ? 'Expand desktop sidebar' : 'Collapse desktop sidebar'}
            className="!h-8 !px-3"
          >
            <span>{flatCollapsed ? 'Expand Rail' : 'Collapse Rail'}</span>
          </OriasButton>
        }
      >
        <div className="rounded-[18px] bg-white border border-[#D4DBE6] overflow-hidden shadow-[0_12px_28px_-16px_rgba(82,39,204,0.2)]">
          <div className="flex h-[340px]">
            <OriasSideNavigation
              embedded
              items={DESKTOP_ITEMS}
              activeId={activeFlat}
              onSelect={setActiveFlat}
              collapsed={flatCollapsed}
              onToggleCollapse={setFlatCollapsed}
              brand={{ title: 'Orias', onClick: () => setActiveFlat('home') }}
            />
            <div className="flex-1 min-w-0 bg-[#F4F5F8]/45" />
          </div>
        </div>
      </OriasPlaygroundCard>

      {/* 02. Arcane Portal Astrolabe — Living Dimensional Vortex Grouped Navigation */}
      <OriasPlaygroundCard
        title="02. Arcane Portal Astrolabe"
        testId="nav-grouped-wizard-section"
        padding="md"
        headerAction={
          <OriasButton
            variant="outline"
            size="sm"
            iconId="sidebar"
            onClick={() => setGroupCollapsed((c) => !c)}
            className="!h-8 !px-3"
          >
            <span>{groupCollapsed ? 'Expand Rail' : 'Collapse Rail'}</span>
          </OriasButton>
        }
      >
        <div className="rounded-[18px] bg-white border border-[#D4DBE6] overflow-hidden shadow-[0_12px_28px_-16px_rgba(82,39,204,0.2)]">
          <div className="flex h-[512px]">
            <OriasSideNavigation
              embedded
              groups={WIZARD_GROUPS}
              activeId={activeGrouped}
              onSelect={setActiveGrouped}
              collapsed={groupCollapsed}
              onToggleCollapse={setGroupCollapsed}
              brand={{ title: 'Grimoire', onClick: () => setActiveGrouped('gr-home') }}
            />
            <div className="flex-1 min-w-0 bg-[#F4F5F8]/45" />
          </div>
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Navigasi Desktop
        </h2>
        <CodeBlock tabs={DESKTOP_CODE_TABS} />
      </section>
    </div>
  );
}
