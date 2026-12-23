import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from 'react';
import { OriasBadge, OriasCounterBadge } from '../AvatarTag/Badge/OriasBadge';
import { OriasButton } from '../Buttons/OriasButton';
import { OriasDropDown } from '../Dropdown/OriasDropDown';
import { OriasEmptyState } from '../Notifications/OriasEmptyState';
import { OriasInput } from '../Forms/OriasInput';
import { OriasScrollArea } from '../Bars/OriasScrollBar';
import {
  OriasChatBubbleSkin,
  type OriasChatBubbleSkinId,
} from '../Skins/ChatBubble/OriasChatBubbleSkin';
import { useOriasChatBubbleSkin } from '../../lib/context/OriasProvider';
import { OriasMarkdownContent } from './OriasMarkdownContent';
import { OriasTooltip } from './OriasTooltip';
import {
  ORIAS_AI_PROVIDERS,
  createAiChatThread,
  deriveAiThreadTitle,
  detectProviderFromApiKey,
  formatAiModelDisplayName,
  getAiProviderById,
  getAiThreadPreview,
  groupApiKeysByProvider,
  maskApiKey,
  sliceAiContextHistory,
  validateProviderModelFormat,
  verifyProviderModelAvailability,
  type OriasAiApiKey,
  type OriasAiChatMessage,
  type OriasAiChatThread,
  type OriasAiModelVerifyResult,
  type OriasAiProvider,
  type OriasAiProviderId,
} from '../../lib/utils/Modals/aiChat';

export type OriasAiVerifyModelFn = (params: {
  providerId: OriasAiProviderId;
  model: string;
  apiKey: string;
}) => Promise<OriasAiModelVerifyResult>;

export type OriasAiModalLayer = 'none' | 'providers' | 'add-key';

export interface OriasAiSendPayload {
  message: string;
  activeKey: OriasAiApiKey | null;
  provider: OriasAiProvider | null;
  history: readonly OriasAiChatMessage[];
  /** Active conversation thread ID so backends can isolate context per thread */
  threadId: string;
}

export interface OriasAiDetectOverrideResult {
  providerId: OriasAiProviderId;
  models?: readonly string[];
}

export interface OriasAiProviderLogoProps {
  providerId: OriasAiProviderId;
  size?: number;
  className?: string;
}

/**
 * Handcrafted vector emblems for popular AI BYOK providers.
 */
export function OriasAiProviderLogo({
  providerId,
  size = 20,
  className = '',
}: OriasAiProviderLogoProps) {
  switch (providerId) {
    case 'gemini':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M12 2.2C13.3 8.1 15.9 10.7 21.8 12C15.9 13.3 13.3 15.9 12 21.8C10.7 15.9 8.1 13.3 2.2 12C8.1 10.7 10.7 8.1 12 2.2Z"
            fill="url(#orias-ai-gemini-grad)"
          />
          <defs>
            <linearGradient id="orias-ai-gemini-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
              <stop stopColor="#4F46E5" />
              <stop offset="0.55" stopColor="#38BDF8" />
              <stop offset="1" stopColor="#FFD426" />
            </linearGradient>
          </defs>
        </svg>
      );
    case 'openai':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <circle cx="12" cy="12" r="8.2" stroke="#059669" strokeWidth="1.8" />
          <path
            d="M12 5.4L17.4 8.6V15.4L12 18.6L6.6 15.4V8.6L12 5.4Z"
            stroke="#059669"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="2.2" fill="#059669" />
        </svg>
      );
    case 'anthropic':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M12 3V21M3 12H21M5.6 5.6L18.4 18.4M18.4 5.6L5.6 18.4"
            stroke="#D97706"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <circle cx="12" cy="12" r="3.2" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.7" />
        </svg>
      );
    case 'groq':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M13.5 2.5L5.5 13H12L10.5 21.5L18.5 11H12L13.5 2.5Z"
            fill="#FFE4E6"
            stroke="#E11D48"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'deepseek':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M3.5 13.2C6 8.2 9.6 6.2 14.2 6.8C17.4 7.2 19.6 9.3 20.5 12C18.2 15.8 14.4 17.8 9.8 17.2C6.8 16.8 4.6 15.2 3.5 13.2Z"
            fill="#E0F2FE"
            stroke="#0284C7"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="14.2" cy="11.4" r="1.7" fill="#0284C7" />
        </svg>
      );
    case 'openrouter':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M5 12H10.5L15 7.5H19M10.5 12L15 16.5H19"
            stroke="#7C3AED"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="5" cy="12" r="2.2" fill="#7C3AED" />
          <circle cx="19" cy="7.5" r="2.1" fill="#38BDF8" />
          <circle cx="19" cy="16.5" r="2.1" fill="#FFD426" />
        </svg>
      );
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M12 3L14.2 9.8L21 12L14.2 14.2L12 21L9.8 14.2L3 12L9.8 9.8L12 3Z"
            fill="#EDE9FE"
            stroke="#5227CC"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

/* ============================================================================
 * Crisp Magical-Playful Orias Action Icons
 * ============================================================================ */

function Star4Glint({ size = 11, color = '#FFD426', className = '' }: { size?: number; color?: string; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path
        d="M8 0.6L9.8 6.2L15.4 8L9.8 9.8L8 15.4L6.2 9.8L0.6 8L6.2 6.2L8 0.6Z"
        fill={color}
      />
    </svg>
  );
}

function ChatBubbleListIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M4.2 5.4C4.2 4.3 5.1 3.4 6.2 3.4H13.8C14.9 3.4 15.8 4.3 15.8 5.4V11.2C15.8 12.3 14.9 13.2 13.8 13.2H9.2L5.6 16.2C5 16.7 4.2 16.3 4.2 15.5V5.4Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M7.3 7.2H12.7M7.3 9.9H10.7"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
    </svg>
  );
}

function KeyVaultIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="7.2" cy="10" r="3.8" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M10.8 10H17.5M14.8 10V12.8M17.5 10V12.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlusKeyIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M10 4.2V15.8M4.2 10H15.8"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloseXIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4 4L12 12M12 4L4 12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function BackArrowIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M10.5 3.5L6 8L10.5 12.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function EyeIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M2.2 10C3.8 6.7 6.7 4.8 10 4.8C13.3 4.8 16.2 6.7 17.8 10C16.2 13.3 13.3 15.2 10 15.2C6.7 15.2 3.8 13.3 2.2 10Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="10" r="2.4" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

function EyeOffIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M3 3L17 17M8.3 8.4C7.9 8.8 7.6 9.4 7.6 10C7.6 11.3 8.7 12.4 10 12.4C10.6 12.4 11.2 12.1 11.6 11.7M6.2 5.9C7.4 5.2 8.6 4.8 10 4.8C13.3 4.8 16.2 6.7 17.8 10C17.1 11.4 16.1 12.6 14.9 13.5M12.7 14.7C11.9 15 11 15.2 10 15.2C6.7 15.2 3.8 13.3 2.2 10C2.9 8.7 3.8 7.5 4.9 6.6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CopyIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect
        x="7"
        y="7"
        width="9.5"
        height="9.5"
        rx="2.4"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M13 7V5.4C13 4.3 12.1 3.5 11 3.5H5.4C4.3 3.5 3.5 4.3 3.5 5.4V11C3.5 12.1 4.3 13 5.4 13H7"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CheckIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M4.5 10.5L8.2 14.2L15.6 6.2"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TrashIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M4 5.8H16M7.5 5.8V4.2C7.5 3.5 8 3 8.7 3H11.3C12 3 12.5 3.5 12.5 4.2V5.8M6 5.8L6.7 15.6C6.8 16.4 7.4 17 8.2 17H11.8C12.6 17 13.2 16.4 13.3 15.6L14 5.8"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SendSparkIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M3.2 9.4L16.6 3.5C17.2 3.2 17.8 3.8 17.5 4.4L11.6 17.8C11.3 18.4 10.4 18.3 10.2 17.7L8.6 12.4L3.3 10.8C2.7 10.6 2.6 9.7 3.2 9.4Z"
        fill="currentColor"
      />
    </svg>
  );
}

function SettingsGearIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 0 0 1.066 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 0 0-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 0 0-2.572 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 0 0-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 0 0-1.066-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 0 0 1.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.573-1.066Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.9" />
    </svg>
  );
}

/** Enchanted Archmage Grimoire Top Crest (Winged Crescent & Star Gem) */
function GrimoireTopCrest() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-3.5 left-1/2 -translate-x-1/2 z-30 drop-shadow-[0_4px_10px_rgba(82,39,204,0.45)]"
    >
      <svg width="108" height="28" viewBox="0 0 108 28" fill="none">
        {/* Left & Right Golden Filigree Scrolls */}
        <path
          d="M 10 18 Q 26 9 43 14 Q 30 21 16 21 Z"
          fill="#FFD426"
          stroke="#1A1429"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M 98 18 Q 82 9 65 14 Q 78 21 92 21 Z"
          fill="#FFD426"
          stroke="#1A1429"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Royal Amethyst Center Shield */}
        <path
          d="M 40 16 L 54 3 L 68 16 L 54 25 Z"
          fill="#5227CC"
          stroke="#1A1429"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Crescent Moon & Starlight Core */}
        <path
          d="M 55.6 9.5 A 5.2 5.2 0 1 0 55.6 18.7 A 3.8 3.8 0 1 1 55.6 9.5 Z"
          fill="#FFD426"
        />
        <path
          d="M 57.5 11.4 L 58.3 13.3 L 60.2 14.1 L 58.3 14.9 L 57.5 16.8 L 56.7 14.9 L 54.8 14.1 L 56.7 13.3 Z"
          fill="#FFFFFF"
        />
        <circle cx="29" cy="16" r="1.9" fill="#93D2FF" stroke="#1A1429" strokeWidth="0.9" />
        <circle cx="79" cy="16" r="1.9" fill="#93D2FF" stroke="#1A1429" strokeWidth="0.9" />
      </svg>
    </div>
  );
}

/** Enchanted Golden Grimoire Side Clasps & Celestial Rune Wings hugging Left & Right Edges */
function GrimoireSideOrnament({ side }: { side: 'left' | 'right' }) {
  const isLeft = side === 'left';
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute top-1/2 -translate-y-1/2 z-30 flex flex-col items-center ${
        isLeft ? '-left-[11px]' : '-right-[11px]'
      }`}
    >
      <svg
        width="18"
        height="220"
        viewBox="0 0 18 220"
        fill="none"
        className={isLeft ? '' : '-scale-x-100'}
      >
        {/* Vertical Starlight Constellation Spine */}
        <line
          x1="12"
          y1="26"
          x2="12"
          y2="194"
          stroke="#FFD426"
          strokeWidth="1.4"
          strokeDasharray="3 5"
          strokeOpacity="0.85"
        />

        {/* Upper Golden Clasp Wing */}
        <path
          d="M 16 24 C 6 24, 3 32, 8 42 L 16 48 Z"
          fill="#FFD426"
          stroke="#1A1429"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="9.5" cy="35" r="2.4" fill="#93D2FF" stroke="#1A1429" strokeWidth="1" />

        {/* Center Arcane Diamond Medallion */}
        <polygon
          points="10,94 16,110 10,126 3,110"
          fill="#5227CC"
          stroke="#1A1429"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <polygon points="10,101 13.5,110 10,119 6.5,110" fill="#FFD426" />
        <circle cx="10" cy="110" r="1.6" fill="#FFFFFF" />

        {/* Tiny Orbiting Twinkle Stars */}
        <path
          d="M 9 68 L 10.2 71.2 L 13.4 72.4 L 10.2 73.6 L 9 76.8 L 7.8 73.6 L 4.6 72.4 L 7.8 71.2 Z"
          fill="#FFD426"
          stroke="#1A1429"
          strokeWidth="0.7"
        />
        <path
          d="M 9 143 L 10.2 146.2 L 13.4 147.4 L 10.2 148.6 L 9 151.8 L 7.8 148.6 L 4.6 147.4 L 7.8 146.2 Z"
          fill="#93D2FF"
          stroke="#1A1429"
          strokeWidth="0.7"
        />

        {/* Lower Golden Clasp Wing */}
        <path
          d="M 16 172 L 8 178 C 3 188, 6 196, 16 196 Z"
          fill="#FFD426"
          stroke="#1A1429"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="9.5" cy="185" r="2.4" fill="#93D2FF" stroke="#1A1429" strokeWidth="1" />
      </svg>
    </div>
  );
}

/** Playful Archmage Witch-Hat Crystal Oracle Orb — Floating AI Trigger Artwork */
function ArchmageOracleOrb({
  open,
  active,
  size = 66,
}: {
  open: boolean;
  active: boolean;
  size?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const auraId = `orias-oracle-aura-${uid}`;
  const orbId = `orias-oracle-orb-${uid}`;
  const hatId = `orias-oracle-hat-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 88 88"
      fill="none"
      aria-hidden="true"
      className="overflow-visible select-none drop-shadow-[0_10px_18px_rgba(82,39,204,0.42)]"
    >
      <defs>
        <radialGradient id={auraId} cx="50%" cy="56%" r="48%">
          <stop offset="0%" stopColor="#93D2FF" stopOpacity="0.65" />
          <stop offset="58%" stopColor="#5227CC" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#5227CC" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={orbId} cx="36%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#7C5AF0" />
          <stop offset="52%" stopColor="#3B1A99" />
          <stop offset="100%" stopColor="#140C33" />
        </radialGradient>
        <linearGradient id={hatId} x1="22" y1="6" x2="66" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7C5AF0" />
          <stop offset="55%" stopColor="#5227CC" />
          <stop offset="100%" stopColor="#2A126E" />
        </linearGradient>
      </defs>

      {/* Soft Levitating Arcane Halo */}
      <circle cx="44" cy="52" r="36" fill={`url(#${auraId})`} />
      <ellipse cx="44" cy="80" rx="18" ry="4" fill="#5227CC" fillOpacity="0.22" />

      {/* Back Orbiting Golden Astrolabe Ring */}
      <ellipse
        cx="44"
        cy="54"
        rx="32"
        ry="11"
        transform="rotate(-14 44 54)"
        stroke="#FFD426"
        strokeWidth="2"
        strokeDasharray="6 4"
        strokeOpacity="0.88"
      />

      {/* Crystal Divination Orb Vessel */}
      <circle
        cx="44"
        cy="54"
        r="24"
        fill={`url(#${orbId})`}
        stroke="#1A1429"
        strokeWidth="2.5"
      />

      {/* Swirling Nebula & Glass Reflection inside the Crystal Orb */}
      <circle cx="37" cy="46" r="14" fill="#49A6F2" fillOpacity="0.22" />
      <path
        d="M 27 46 C 30 37, 40 34, 49 35"
        stroke="#FFFFFF"
        strokeOpacity="0.65"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="29" cy="52" r="1.5" fill="#93D2FF" />
      <circle cx="58" cy="59" r="1.4" fill="#FFD426" />

      {/* Inner Core Icon: Close Seal when Open, Radiant AI Starburst when Closed */}
      {open ? (
        <g>
          <path
            d="M 37.5 47.5 L 50.5 60.5 M 50.5 47.5 L 37.5 60.5"
            stroke="#FFD426"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle cx="44" cy="54" r="14" stroke="#93D2FF" strokeOpacity="0.45" strokeWidth="1.2" />
        </g>
      ) : (
        <g className="transition-transform duration-300 group-hover:scale-110" style={{ transformOrigin: '44px 54px' }}>
          <path
            d="M 44 41.5 L 47.2 50.8 L 56.5 54 L 47.2 57.2 L 44 66.5 L 40.8 57.2 L 31.5 54 L 40.8 50.8 Z"
            fill="#FFD426"
            stroke="#1A1429"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <circle cx="44" cy="54" r="2.2" fill="#FFFFFF" />
          <path
            d="M 55 43.5 L 56.3 46.7 L 59.5 48 L 56.3 49.3 L 55 52.5 L 53.7 49.3 L 50.5 48 L 53.7 46.7 Z"
            fill="#93D2FF"
          />
        </g>
      )}

      {/* Front Golden Astrolabe Arc Wrapping Across the Orb */}
      <path
        d="M 14 60 C 26 70, 62 63, 74 47"
        stroke="#FFD426"
        strokeWidth="2.1"
        strokeLinecap="round"
        fill="none"
      />

      {/* Playful Tilted Archmage Witch Hat Perched Jauntily on Top */}
      <g
        transform={open ? 'translate(0, -2) rotate(-10 44 32)' : 'rotate(-6 44 32)'}
        className="transition-transform duration-300"
      >
        {/* Hat Wide Brim */}
        <path
          d="M 16 34 C 24 27, 64 27, 72 34 C 63 39, 25 39, 16 34 Z"
          fill="#3B1A99"
          stroke="#1A1429"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        {/* Hat Cone Crown with Playful Bent Tip */}
        <path
          d="M 27 32 C 30 19, 36 10, 48 6 C 53 4.5, 58 7, 56 12 C 54 15, 50 15, 52 19 C 56 23, 59 27, 61 32 Z"
          fill={`url(#${hatId})`}
          stroke="#1A1429"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        {/* Golden Hatband */}
        <path
          d="M 28.5 29.5 Q 44 33 59.5 29.5 L 60.5 33 Q 44 36.5 27.5 33 Z"
          fill="#FFD426"
          stroke="#1A1429"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Hatband Star Buckle */}
        <rect
          x="40"
          y="28.5"
          width="8"
          height="6.5"
          rx="1.8"
          fill="#FFFBEB"
          stroke="#1A1429"
          strokeWidth="1.5"
        />
        <rect x="42.4" y="30.5" width="3.2" height="2.6" rx="0.6" fill="#5227CC" />

        {/* Dangling Golden Star Charm on the Bent Hat Tip */}
        <path
          d="M 59 12 L 60.4 15.6 L 64 17 L 60.4 18.4 L 59 22 L 57.6 18.4 L 54 17 L 57.6 15.6 Z"
          fill="#FFD426"
          stroke="#1A1429"
          strokeWidth="1"
          strokeLinejoin="round"
        />
      </g>

      {/* Floating Twinkle Sparkles Flanking the Orb */}
      <path
        d="M 14 40 L 15.3 43.2 L 18.5 44.5 L 15.3 45.8 L 14 49 L 12.7 45.8 L 9.5 44.5 L 12.7 43.2 Z"
        fill="#FFD426"
        className="orias-eco-star-twinkle"
      />
      <circle cx="74" cy="36" r="2.2" fill="#93D2FF" stroke="#1A1429" strokeWidth="0.9" />

      {/* Live Status Crystal Gem (Emerald = API Key Ready, Citrine = Needs Setup) */}
      <g transform="translate(68, 66)">
        {active && (
          <circle cx="0" cy="0" r="8" fill="#34D399" fillOpacity="0.32" />
        )}
        <circle
          cx="0"
          cy="0"
          r="5"
          fill={active ? '#10B981' : '#FFD426'}
          stroke="#FFFFFF"
          strokeWidth="2"
        />
      </g>
    </svg>
  );
}

function TestBoltIcon({ size = 13 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M11.2 2.4L4.6 11H10L8.8 17.6L15.4 9H10L11.2 2.4Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ============================================================================
 * 1. OriasAiKeyVault — Magical Provider Relic Grid (Logo + Cloud Badge)
 * ============================================================================ */

export interface OriasAiKeyVaultProps {
  apiKeys: readonly OriasAiApiKey[];
  activeKeyId: string | null;
  providers?: readonly OriasAiProvider[];
  inspectedProviderId?: OriasAiProviderId | null;
  onInspectProvider?: (providerId: OriasAiProviderId | null) => void;
  /** Optional controlled open state for per-provider Model Settings */
  modelSettingsOpen?: boolean;
  onToggleModelSettings?: (open: boolean) => void;
  onAddProviderModel?: (providerId: OriasAiProviderId, model: string) => void;
  onDeleteProviderModel?: (providerId: OriasAiProviderId, model: string) => void;
  /** Optional custom model verifier (defaults to official provider `/models` endpoint check) */
  onVerifyModel?: OriasAiVerifyModelFn;
  onSelectKey: (keyId: string) => void;
  onDeleteKey: (keyId: string) => void;
  onChangeModel?: (keyId: string, model: string) => void;
  onRequestAddKey?: () => void;
  compact?: boolean;
  className?: string;
  testId?: string;
}

export function OriasAiKeyVault({
  apiKeys,
  activeKeyId,
  providers = ORIAS_AI_PROVIDERS,
  inspectedProviderId: controlledInspectedId,
  onInspectProvider,
  modelSettingsOpen: controlledModelSettingsOpen,
  onToggleModelSettings,
  onAddProviderModel,
  onDeleteProviderModel,
  onVerifyModel,
  onSelectKey,
  onDeleteKey,
  onChangeModel,
  onRequestAddKey,
  compact = false,
  className = '',
  testId = 'orias-ai-key-vault',
}: OriasAiKeyVaultProps) {
  const [internalInspectedId, setInternalInspectedId] =
    useState<OriasAiProviderId | null>(null);
  const [internalModelSettingsOpen, setInternalModelSettingsOpen] = useState(false);
  const [newModelDraft, setNewModelDraft] = useState('');
  const [formatError, setFormatError] = useState<{
    message: string;
    suggestion?: string;
  } | null>(null);
  const [modelTests, setModelTests] = useState<
    Record<string, { status: 'loading' | 'ok' | 'fail'; message?: string }>
  >({});
  const testResetTimersRef = useRef<Record<string, number>>({});
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      Object.values(testResetTimersRef.current).forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const inspectedProviderId =
    controlledInspectedId !== undefined ? controlledInspectedId : internalInspectedId;

  const modelSettingsOpen =
    controlledModelSettingsOpen !== undefined
      ? controlledModelSettingsOpen
      : internalModelSettingsOpen;

  const setModelSettings = (next: boolean) => {
    if (controlledModelSettingsOpen === undefined) {
      setInternalModelSettingsOpen(next);
    }
    setFormatError(null);
    onToggleModelSettings?.(next);
  };

  const setInspected = (id: OriasAiProviderId | null) => {
    if (controlledInspectedId === undefined) {
      setInternalInspectedId(id);
    }
    setModelSettings(false);
    setNewModelDraft('');
    setFormatError(null);
    onInspectProvider?.(id);
  };

  // Only providers that have >= 1 saved API key are displayed
  const activeGroups = useMemo(
    () => groupApiKeysByProvider(apiKeys, providers),
    [apiKeys, providers]
  );

  const inspectedGroup = useMemo(
    () =>
      inspectedProviderId
        ? activeGroups.find((g) => g.provider.id === inspectedProviderId) ?? null
        : null,
    [activeGroups, inspectedProviderId]
  );

  useEffect(() => {
    if (inspectedProviderId && !inspectedGroup) {
      setInspected(null);
    }
  }, [inspectedProviderId, inspectedGroup]);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopy = (item: OriasAiApiKey) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(item.apiKey).catch(() => {});
    }
    setCopiedId(item.id);
    window.setTimeout(() => {
      setCopiedId((cur) => (cur === item.id ? null : cur));
    }, 1400);
  };

  if (activeGroups.length === 0) {
    return (
      <div className={`h-full flex items-center justify-center ${className}`} data-testid={testId}>
        <OriasEmptyState
          size={compact ? 'sm' : 'md'}
          frameless={compact}
          illustration="empty"
          title="Belum ada provider"
          description="Tambahkan API key untuk memunculkan logo provider di sini."
          actionLabel={onRequestAddKey ? '+ Tambah API Key' : undefined}
          onAction={onRequestAddKey}
        />
      </div>
    );
  }

  // DRILL-DOWN VIEW: Magical Crystal Key Cards + Per-Provider Model Manager (Per-Row Test Button)
  if (inspectedGroup) {
    const { provider, keys } = inspectedGroup;
    const canManageModels = Boolean(onAddProviderModel || onDeleteProviderModel);
    const preferredKey =
      keys.find((k) => k.id === activeKeyId) ?? keys[0] ?? null;

    const addValidatedModel = (candidateModel: string) => {
      if (!onAddProviderModel) return;
      const fmt = validateProviderModelFormat(provider.id, candidateModel);
      if (!fmt.valid) {
        setFormatError({
          message: fmt.error ?? 'Format ID model tidak valid.',
          suggestion: fmt.suggestion,
        });
        return;
      }
      setFormatError(null);
      if (!provider.models.includes(fmt.normalized)) {
        onAddProviderModel(provider.id, fmt.normalized);
      }
      setNewModelDraft('');
    };

    const handleSubmitNewModel = (e: FormEvent) => {
      e.preventDefault();
      addValidatedModel(newModelDraft);
    };

    const scheduleTestReset = (testKey: string) => {
      if (testResetTimersRef.current[testKey]) {
        window.clearTimeout(testResetTimersRef.current[testKey]);
      }
      testResetTimersRef.current[testKey] = window.setTimeout(() => {
        setModelTests((prev) => {
          if (!prev[testKey]) return prev;
          const next = { ...prev };
          delete next[testKey];
          return next;
        });
        delete testResetTimersRef.current[testKey];
      }, 2200);
    };

    const handleTestRowModel = async (modelName: string) => {
      const testKey = `${provider.id}:${modelName}`;
      if (modelTests[testKey]?.status === 'loading') return;

      if (testResetTimersRef.current[testKey]) {
        window.clearTimeout(testResetTimersRef.current[testKey]);
        delete testResetTimersRef.current[testKey];
      }

      setModelTests((prev) => ({
        ...prev,
        [testKey]: { status: 'loading' },
      }));

      try {
        const result = onVerifyModel
          ? await onVerifyModel({
              providerId: provider.id,
              model: modelName,
              apiKey: preferredKey?.apiKey ?? '',
            })
          : await verifyProviderModelAvailability({
              providerId: provider.id,
              model: modelName,
              apiKey: preferredKey?.apiKey ?? '',
            });

        setModelTests((prev) => ({
          ...prev,
          [testKey]: {
            status: result.available ? 'ok' : 'fail',
            message: result.message,
          },
        }));
      } catch {
        setModelTests((prev) => ({
          ...prev,
          [testKey]: {
            status: 'fail',
            message: 'Gagal menghubungi endpoint provider.',
          },
        }));
      } finally {
        scheduleTestReset(testKey);
      }
    };

    return (
      <div className={`space-y-3.5 ${className}`} data-testid={`${testId}-detail-${provider.id}`}>
        {controlledInspectedId === undefined && (
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#E8EEFA]">
            <button
              type="button"
              onClick={() => setInspected(null)}
              className="inline-flex items-center gap-1.5 font-display text-xs font-extrabold text-[#5227CC] hover:text-[#3B169E] cursor-pointer"
            >
              <BackArrowIcon size={14} />
              <span>Provider</span>
            </button>
            <div className="inline-flex items-center gap-2">
              <OriasAiProviderLogo providerId={provider.id} size={17} />
              <span className="font-display text-xs font-extrabold text-[#1A1429]">
                {provider.name}
              </span>
              {canManageModels && (
                <OriasTooltip placement="bottom" content="Kelola Model">
                  <button
                    type="button"
                    onClick={() => setModelSettings(!modelSettingsOpen)}
                    aria-label={`Pengaturan model ${provider.name}`}
                    data-testid={`${testId}-toggle-models-${provider.id}`}
                    className={`w-7 h-7 rounded-full inline-flex items-center justify-center transition-all cursor-pointer ${
                      modelSettingsOpen
                        ? 'bg-[#5227CC] text-white shadow-xs'
                        : 'bg-white border border-[#D8E2F5] text-[#545A6E] hover:border-[#5227CC] hover:text-[#5227CC]'
                    }`}
                  >
                    <SettingsGearIcon size={13} />
                  </button>
                </OriasTooltip>
              )}
            </div>
          </div>
        )}

        {/* Per-Provider Model Settings Panel (Add/Delete Models + Per-Model Test Button) */}
        {canManageModels && modelSettingsOpen && (
          <div
            data-testid={`${testId}-model-manager-${provider.id}`}
            className="orias-ai-panel-in rounded-[20px] p-3.5 space-y-3"
            style={{
              background: `linear-gradient(155deg, #FFFFFF 0%, ${provider.softBg} 100%)`,
              border: `1.5px solid ${provider.softBorder}`,
              boxShadow: '0 14px 28px -20px rgba(82,39,204,0.35)',
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-display text-xs font-extrabold text-[#1A1429]">
                  Pengaturan Model
                </span>
                <OriasBadge shape="cloud" tone={provider.badgeTone} size="sm">
                  {provider.models.length}
                </OriasBadge>
              </div>
            </div>

            {/* Add Official Model Form */}
            {onAddProviderModel && (
              <div className="space-y-2">
                <form onSubmit={handleSubmitNewModel} className="flex items-center gap-2">
                  <div className="flex-1 min-w-0">
                    <OriasInput
                      value={newModelDraft}
                      onChange={(e) => {
                        setNewModelDraft(e.target.value);
                        if (formatError) setFormatError(null);
                      }}
                      placeholder={`Format resmi: ${provider.modelExample ?? 'id-model'}`}
                      aria-label={`Tambah model baru untuk ${provider.name}`}
                      autoComplete="off"
                      spellCheck={false}
                    />
                  </div>
                  <OriasTooltip placement="bottom" content="Tambah Model">
                    <button
                      type="submit"
                      disabled={!newModelDraft.trim()}
                      aria-label="Tambah model"
                      data-testid={`${testId}-add-model-btn`}
                      className="w-10 h-10 rounded-[13px] disabled:opacity-45 disabled:cursor-not-allowed text-white inline-flex items-center justify-center transition-transform hover:scale-105 active:scale-95 cursor-pointer shrink-0 shadow-[0_8px_16px_-8px_rgba(82,39,204,0.65)]"
                      style={{
                        background: 'linear-gradient(135deg, #5227CC 0%, #49A6F2 100%)',
                      }}
                    >
                      <PlusKeyIcon size={16} />
                    </button>
                  </OriasTooltip>
                </form>

                {/* Inline format hint ONLY if user entered wrong official format */}
                {formatError && (
                  <div
                    data-testid={`${testId}-format-error`}
                    className="rounded-[12px] px-3 py-2 text-[10.5px] font-mono font-semibold bg-[#FFFBEB] border border-[#FDE68A] text-[#92400E] flex flex-wrap items-center justify-between gap-2"
                  >
                    <span className="leading-snug flex-1 min-w-[160px]">
                      {formatError.message}
                    </span>
                    {formatError.suggestion && (
                      <button
                        type="button"
                        onClick={() => addValidatedModel(formatError.suggestion!)}
                        className="px-2 py-0.5 rounded-full bg-white border border-[#F59E0B] text-[#B45309] font-bold hover:bg-[#FEF3C7] cursor-pointer shrink-0"
                      >
                        Pakai &ldquo;{formatError.suggestion}&rdquo;
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Managed Models List with Per-Row Test Button (Idle -> Loading -> ✓ / ×) & Delete Icon */}
            {provider.models.length > 0 ? (
              <div className="space-y-1.5">
                {provider.models.map((modelName) => {
                  const testKey = `${provider.id}:${modelName}`;
                  const testState = modelTests[testKey];
                  const testTooltip =
                    testState?.status === 'loading'
                      ? 'Menguji model...'
                      : testState?.status === 'ok'
                        ? testState.message ?? 'Model tersedia'
                        : testState?.status === 'fail'
                          ? testState.message ?? 'Model tidak tersedia'
                          : 'Test ketersediaan model';

                  return (
                    <div
                      key={modelName}
                      data-testid={`${testId}-model-row-${modelName}`}
                      className="flex items-center justify-between gap-2 rounded-[12px] bg-white/95 border border-[#E4ECF8] px-3 py-2"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          aria-hidden="true"
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: provider.accent }}
                        />
                        <span
                          title={modelName}
                          className="font-mono text-[11px] font-bold text-[#1A1429] truncate"
                        >
                          {formatAiModelDisplayName(modelName)}
                        </span>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        {/* Per-Model Test Button: Bolt -> Spinner -> Check (✓) or X (×) */}
                        <OriasTooltip placement="bottom" content={testTooltip}>
                          <button
                            type="button"
                            onClick={() => void handleTestRowModel(modelName)}
                            aria-label={`Test model ${modelName}`}
                            data-testid={`${testId}-test-model-${modelName}`}
                            data-test-status={testState?.status ?? 'idle'}
                            className={`w-7 h-7 rounded-[9px] inline-flex items-center justify-center transition-all cursor-pointer ${
                              testState?.status === 'ok'
                                ? 'bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]'
                                : testState?.status === 'fail'
                                  ? 'bg-[#FFF1F2] text-[#E11D48] border border-[#FECDD3]'
                                  : testState?.status === 'loading'
                                    ? 'bg-[#F3EEFF] text-[#5227CC] border border-[#D8CEFA]'
                                    : 'bg-[#F6F8FD] hover:bg-[#F3EEFF] text-[#5227CC] border border-[#DCE5F5] hover:border-[#C7B4FA]'
                            }`}
                          >
                            {testState?.status === 'loading' ? (
                              <span className="w-3.5 h-3.5 rounded-full border-2 border-[#D8CEFA] border-t-[#5227CC] animate-spin" />
                            ) : testState?.status === 'ok' ? (
                              <CheckIcon size={13} />
                            ) : testState?.status === 'fail' ? (
                              <CloseXIcon size={11} />
                            ) : (
                              <TestBoltIcon size={13} />
                            )}
                          </button>
                        </OriasTooltip>

                        {onDeleteProviderModel && (
                          <OriasTooltip placement="bottom" content="Hapus model">
                            <button
                              type="button"
                              onClick={() => onDeleteProviderModel(provider.id, modelName)}
                              aria-label={`Hapus model ${modelName}`}
                              className="w-7 h-7 rounded-[9px] bg-[#FFF1F2] hover:bg-[#FFE4E6] text-[#E11D48] border border-[#FECDD3] inline-flex items-center justify-center transition-colors cursor-pointer"
                            >
                              <TrashIcon size={13} />
                            </button>
                          </OriasTooltip>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="font-mono text-[10.5px] font-semibold text-[#64748B] text-center py-2">
                Belum ada model — masukkan ID model resmi di atas.
              </p>
            )}
          </div>
        )}

        <div className="space-y-3">
          {keys.map((item) => {
            const isActive = item.id === activeKeyId;
            const isRevealed = Boolean(revealedIds[item.id]);
            const isCopied = copiedId === item.id;

            const modelOptions = provider.models.map((m) => ({
              value: m,
              label: formatAiModelDisplayName(m),
              swatch: provider.accent,
            }));

            return (
              <div
                key={item.id}
                data-testid={`${testId}-item-${item.id}`}
                className="relative rounded-[20px] p-3.5 pl-4 transition-all overflow-visible"
                style={{
                  background: isActive
                    ? 'linear-gradient(155deg, #FFFFFF 0%, #F7F4FF 60%, #F0F8FF 100%)'
                    : 'linear-gradient(160deg, #FFFFFF 0%, #FAFBFD 100%)',
                  border: isActive
                    ? `1.5px solid ${provider.accent}`
                    : '1.5px solid #E2EAF7',
                  boxShadow: isActive
                    ? '0 14px 30px -18px rgba(82,39,204,0.45), inset 0 1px 0 rgba(255,255,255,0.95)'
                    : '0 10px 24px -20px rgba(26,20,41,0.28)',
                }}
              >
                {/* Left Crystal Aura Accent Bar */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-3 bottom-3 w-[3.5px] rounded-r-full"
                  style={{
                    background: isActive
                      ? `linear-gradient(180deg, ${provider.accent}, #49A6F2, #FFD426)`
                      : provider.softBorder,
                  }}
                />

                {/* Top Row: Label + Masked Key + Pure Icon Actions */}
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-display text-xs font-extrabold text-[#1A1429] truncate">
                        {item.label}
                      </p>
                      {isActive && (
                        <OriasBadge shape="cloud" tone="emerald" size="sm" live>
                          Aktif
                        </OriasBadge>
                      )}
                    </div>
                    <p className="font-mono text-[11px] font-semibold text-[#64748B] mt-1 break-all">
                      {isRevealed ? item.apiKey : maskApiKey(item.apiKey)}
                    </p>
                  </div>

                  {/* Pure Icon Buttons: Eye / Copy / Trash */}
                  <div className="flex items-center gap-1 shrink-0">
                    <OriasTooltip
                      placement="bottom"
                      content={isRevealed ? 'Sembunyikan' : 'Intip Key'}
                    >
                      <button
                        type="button"
                        onClick={() => toggleReveal(item.id)}
                        aria-label={isRevealed ? 'Sembunyikan API key' : 'Intip API key'}
                        className={`w-8 h-8 rounded-[11px] inline-flex items-center justify-center transition-all cursor-pointer ${
                          isRevealed
                            ? 'bg-[#F3EEFF] text-[#5227CC] border border-[#D8CEFA]'
                            : 'bg-white/90 text-[#64748B] hover:text-[#5227CC] border border-[#E4ECF8] hover:border-[#C7B4FA]'
                        }`}
                      >
                        {isRevealed ? <EyeOffIcon size={15} /> : <EyeIcon size={15} />}
                      </button>
                    </OriasTooltip>

                    <OriasTooltip
                      placement="bottom"
                      content={isCopied ? 'Tersalin!' : 'Salin Key'}
                    >
                      <button
                        type="button"
                        onClick={() => handleCopy(item)}
                        aria-label="Salin API key"
                        className={`w-8 h-8 rounded-[11px] inline-flex items-center justify-center transition-all cursor-pointer ${
                          isCopied
                            ? 'bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]'
                            : 'bg-white/90 text-[#64748B] hover:text-[#1E88E5] border border-[#E4ECF8] hover:border-[#93D2FF]'
                        }`}
                      >
                        {isCopied ? <CheckIcon size={15} /> : <CopyIcon size={15} />}
                      </button>
                    </OriasTooltip>

                    <OriasTooltip placement="bottom" content="Hapus Key">
                      <button
                        type="button"
                        onClick={() => onDeleteKey(item.id)}
                        aria-label={`Hapus ${item.label}`}
                        className="w-8 h-8 rounded-[11px] bg-[#FFF1F2] hover:bg-[#FFE4E6] text-[#E11D48] border border-[#FECDD3] inline-flex items-center justify-center transition-all cursor-pointer"
                      >
                        <TrashIcon size={15} />
                      </button>
                    </OriasTooltip>
                  </div>
                </div>

                {/* Bottom Row: Official OriasDropDown Model Picker + Activate Button */}
                <div className="mt-3 pt-2.5 border-t border-[#EDF1FA] flex items-center justify-between gap-2">
                  <div className="flex-1 min-w-0 max-w-[205px]">
                    {onChangeModel && modelOptions.length > 0 ? (
                      <OriasDropDown
                        size="sm"
                        ariaLabel={`Model untuk ${item.label}`}
                        value={
                          provider.models.includes(item.model)
                            ? item.model
                            : provider.models[0]
                        }
                        options={modelOptions}
                        onChange={(nextModel) => onChangeModel(item.id, nextModel)}
                        className="w-full"
                      />
                    ) : (
                      <span
                        title={item.model || undefined}
                        className="font-mono text-[10.5px] font-bold text-[#64748B]"
                      >
                        {item.model ? formatAiModelDisplayName(item.model) : 'Belum ada model'}
                      </span>
                    )}
                  </div>

                  {!isActive && (
                    <OriasButton
                      variant="primary"
                      size="sm"
                      onClick={() => onSelectKey(item.id)}
                      className="!h-8 !px-3.5 shrink-0"
                    >
                      <span>Pakai</span>
                    </OriasButton>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // PROVIDER RELIC GRID — Shows ONLY providers with saved keys (Logo + Cloud Count Badge, bottom tooltip never clips!)
  return (
    <div className={`py-3 pb-10 ${className}`} data-testid={testId}>
      <div className="grid grid-cols-3 gap-5 place-items-center">
        {activeGroups.map(({ provider, keys }) => {
          const hasActiveKey = keys.some((k) => k.id === activeKeyId);
          const counterTone = hasActiveKey
            ? 'emerald'
            : provider.badgeTone === 'prism' || provider.badgeTone === 'glass'
              ? 'amethyst'
              : provider.badgeTone;

          return (
            <OriasTooltip
              key={provider.id}
              placement="bottom"
              tone="prism"
              content={`${provider.name} · ${keys.length} Key`}
            >
              <OriasCounterBadge
                count={keys.length}
                shape="cloud"
                tone={counterTone}
                pulse={hasActiveKey}
              >
                <button
                  type="button"
                  aria-label={`Buka daftar ${keys.length} API key ${provider.name}`}
                  onClick={() => setInspected(provider.id)}
                  data-testid={`${testId}-provider-icon-${provider.id}`}
                  className="group relative w-[70px] h-[70px] rounded-[22px] inline-flex items-center justify-center transition-all duration-200 cursor-pointer hover:-translate-y-1.5 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5227CC]"
                  style={{
                    background: hasActiveKey
                      ? `linear-gradient(150deg, #FFFFFF 0%, ${provider.softBg} 100%)`
                      : 'linear-gradient(155deg, #FFFFFF 0%, #F7F9FF 100%)',
                    border: hasActiveKey
                      ? `2px solid ${provider.accent}`
                      : `1.5px solid ${provider.softBorder}`,
                    boxShadow: hasActiveKey
                      ? '0 16px 30px -16px rgba(82,39,204,0.48), inset 0 1px 0 rgba(255,255,255,0.95)'
                      : '0 10px 22px -16px rgba(26,20,41,0.32), inset 0 1px 0 rgba(255,255,255,0.9)',
                  }}
                >
                  {/* Soft ambient aura glow */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2 rounded-full blur-md opacity-45 group-hover:opacity-80 transition-opacity"
                    style={{ backgroundColor: provider.softBg }}
                  />
                  {/* Corner sparkle glint on the active provider medallion */}
                  {hasActiveKey && (
                    <Star4Glint
                      size={10}
                      color="#FFD426"
                      className="orias-eco-star-twinkle pointer-events-none absolute bottom-1.5 left-1.5 z-20"
                    />
                  )}
                  <span className="relative z-10 transition-transform duration-200 group-hover:scale-110">
                    <OriasAiProviderLogo providerId={provider.id} size={32} />
                  </span>
                </button>
              </OriasCounterBadge>
            </OriasTooltip>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. OriasAiKeyForm — Multi-Row Auto-Detect Crystal Key Entry (No Manual Picker!)
 * ============================================================================ */

type DetectPhase = 'idle' | 'detecting' | 'detected' | 'unrecognized';

interface KeyDraftRow {
  rowId: string;
  rawKey: string;
  showKey: boolean;
  label: string;
  phase: DetectPhase;
  provider: OriasAiProvider | null;
  models: readonly string[];
  model: string;
}

function createEmptyKeyRow(): KeyDraftRow {
  return {
    rowId: `row-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    rawKey: '',
    showKey: false,
    label: '',
    phase: 'idle',
    provider: null,
    models: [],
    model: '',
  };
}

export interface OriasAiKeyFormProps {
  providers?: readonly OriasAiProvider[];
  /** Optional custom async detector (e.g. ping backend to identify key & fetch live models) */
  onDetectProvider?: (
    apiKey: string
  ) => Promise<OriasAiDetectOverrideResult | null> | OriasAiDetectOverrideResult | null;
  /** Called for single or batch submissions */
  onSubmitKey?: (entry: Omit<OriasAiApiKey, 'id' | 'createdAt'>) => void;
  /** Preferred batch callback when saving multiple keys at once */
  onSubmitKeys?: (entries: readonly Omit<OriasAiApiKey, 'id' | 'createdAt'>[]) => void;
  onCancel?: () => void;
  className?: string;
  testId?: string;
}

export function OriasAiKeyForm({
  providers = ORIAS_AI_PROVIDERS,
  onDetectProvider,
  onSubmitKey,
  onSubmitKeys,
  onCancel,
  className = '',
  testId = 'orias-ai-key-form',
}: OriasAiKeyFormProps) {
  const [rows, setRows] = useState<KeyDraftRow[]>(() => [createEmptyKeyRow()]);
  const timersRef = useRef<Record<string, number>>({});

  useEffect(() => {
    return () => {
      Object.values(timersRef.current).forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const handleKeyInputChange = (rowId: string, nextValue: string) => {
    if (timersRef.current[rowId]) {
      window.clearTimeout(timersRef.current[rowId]);
      delete timersRef.current[rowId];
    }

    const trimmed = nextValue.trim();

    if (!trimmed) {
      setRows((prev) =>
        prev.map((r) =>
          r.rowId === rowId
            ? { ...r, rawKey: nextValue, phase: 'idle', provider: null, models: [], model: '' }
            : r
        )
      );
      return;
    }

    // Immediate loading state while scanning the key
    setRows((prev) =>
      prev.map((r) =>
        r.rowId === rowId
          ? { ...r, rawKey: nextValue, phase: 'detecting', provider: null }
          : r
      )
    );

    if (trimmed.length < 8) return;

    timersRef.current[rowId] = window.setTimeout(async () => {
      try {
        let resolvedProvider: OriasAiProvider | null = null;
        let resolvedModels: readonly string[] = [];

        if (onDetectProvider) {
          const override = await onDetectProvider(trimmed);
          if (override) {
            resolvedProvider = getAiProviderById(override.providerId, providers);
            resolvedModels =
              override.models && override.models.length > 0
                ? override.models
                : resolvedProvider?.models ?? [];
          }
        } else {
          const match = detectProviderFromApiKey(trimmed, providers);
          if (match) {
            resolvedProvider = match.provider;
            resolvedModels = match.provider.models;
          }
        }

        setRows((prev) =>
          prev.map((r) => {
            if (r.rowId !== rowId || r.rawKey.trim() !== trimmed) return r;
            if (resolvedProvider) {
              const nextModel =
                r.model && resolvedModels.includes(r.model)
                  ? r.model
                  : resolvedModels[0] ?? '';
              return {
                ...r,
                phase: 'detected',
                provider: resolvedProvider,
                models: resolvedModels,
                model: nextModel,
              };
            }
            return {
              ...r,
              phase: 'unrecognized',
              provider: null,
              models: [],
              model: '',
            };
          })
        );
      } catch {
        setRows((prev) =>
          prev.map((r) =>
            r.rowId === rowId ? { ...r, phase: 'unrecognized', provider: null } : r
          )
        );
      }
    }, 480);
  };

  const handleAddRow = () => {
    setRows((prev) => [...prev, createEmptyKeyRow()]);
  };

  const handleRemoveRow = (rowId: string) => {
    if (timersRef.current[rowId]) {
      window.clearTimeout(timersRef.current[rowId]);
      delete timersRef.current[rowId];
    }
    setRows((prev) => (prev.length > 1 ? prev.filter((r) => r.rowId !== rowId) : prev));
  };

  const readyRows = rows.filter((r) => r.phase === 'detected' && r.provider);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (readyRows.length === 0) return;

    const entries: Omit<OriasAiApiKey, 'id' | 'createdAt'>[] = readyRows.map((r) => {
      const candidateModel = r.model.trim();
      const fmt = candidateModel
        ? validateProviderModelFormat(r.provider!.id, candidateModel)
        : null;
      return {
        providerId: r.provider!.id,
        label: r.label.trim() || `${r.provider!.shortName} Utama`,
        apiKey: r.rawKey.trim(),
        model: fmt?.valid ? fmt.normalized : r.provider!.models[0] ?? '',
      };
    });

    if (onSubmitKeys) {
      onSubmitKeys(entries);
    } else if (onSubmitKey) {
      entries.forEach((entry) => onSubmitKey(entry));
    }

    setRows([createEmptyKeyRow()]);
  };

  return (
    <form onSubmit={handleSubmit} className={`space-y-3.5 ${className}`} data-testid={testId}>
      {/* Top Action Button to add multiple API key inputs at once (replaces explanatory banner!) */}
      <button
        type="button"
        onClick={handleAddRow}
        data-testid={`${testId}-add-row`}
        className="group w-full rounded-[18px] px-3.5 py-2.5 flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer hover:-translate-y-0.5 active:scale-[0.99]"
        style={{
          background:
            'linear-gradient(120deg, rgba(244,240,255,0.92) 0%, rgba(235,247,255,0.92) 55%, rgba(255,251,230,0.92) 100%)',
          border: '1.5px dashed rgba(82, 39, 204, 0.36)',
        }}
      >
        <span className="w-6 h-6 rounded-full bg-white border border-[#D8CEFA] text-[#5227CC] inline-flex items-center justify-center shadow-2xs group-hover:bg-[#5227CC] group-hover:text-white transition-colors">
          <PlusKeyIcon size={13} />
        </span>
        <span className="font-display text-xs font-extrabold text-[#5227CC]">
          Tambah Input API Key
        </span>
        <Star4Glint size={10} color="#FFD426" />
      </button>

      {/* Multi-Key Auto-Detect Input Rows */}
      <div className="space-y-3">
        {rows.map((row, idx) => {
          const provider = row.provider;
          const modelOptions = row.models.map((m) => ({
            value: m,
            label: formatAiModelDisplayName(m),
            swatch: provider?.accent ?? '#5227CC',
          }));

          return (
            <div
              key={row.rowId}
              data-testid={`${testId}-row-${idx}`}
              data-detect-phase={row.phase}
              className="relative rounded-[20px] p-3.5 space-y-3 transition-all duration-300"
              style={{
                background:
                  row.phase === 'detected' && provider
                    ? `linear-gradient(155deg, #FFFFFF 0%, ${provider.softBg} 100%)`
                    : 'linear-gradient(155deg, #FFFFFF 0%, #F8FAFF 100%)',
                border:
                  row.phase === 'detected' && provider
                    ? `1.5px solid ${provider.accent}`
                    : row.phase === 'unrecognized'
                      ? '1.5px solid #F59E0B'
                      : '1.5px solid #DDE6F7',
                boxShadow:
                  row.phase === 'detected'
                    ? '0 12px 26px -18px rgba(82,39,204,0.38)'
                    : '0 8px 20px -18px rgba(26,20,41,0.22)',
              }}
            >
              {/* Row Top: Auto-Detect Morphing Medallion + Status + Optional Remove Row */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  {/* Morphing Provider Indicator: Spark -> Loading Ring -> Provider Logo */}
                  <span
                    className="w-9 h-9 rounded-[12px] bg-white inline-flex items-center justify-center shrink-0 transition-all"
                    style={{
                      border:
                        row.phase === 'detected' && provider
                          ? `1.5px solid ${provider.softBorder}`
                          : '1.5px solid #E2EAF7',
                    }}
                  >
                    {row.phase === 'detecting' ? (
                      <span className="relative inline-flex items-center justify-center w-6 h-6">
                        <span className="absolute inset-0 rounded-full border-2 border-[#E2EAF7] border-t-[#5227CC] border-r-[#49A6F2] animate-spin" />
                        <Star4Glint size={8} color="#FFD426" />
                      </span>
                    ) : row.phase === 'detected' && provider ? (
                      <OriasAiProviderLogo
                        providerId={provider.id}
                        size={22}
                        className="orias-ai-panel-in"
                      />
                    ) : row.phase === 'unrecognized' ? (
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <circle cx="12" cy="12" r="9" stroke="#D97706" strokeWidth="1.9" />
                        <path d="M12 8V12.5M12 16H12.01" stroke="#D97706" strokeWidth="2.1" strokeLinecap="round" />
                      </svg>
                    ) : (
                      <Star4Glint size={15} color="#7C5CFF" />
                    )}
                  </span>

                  <div className="min-w-0">
                    {row.phase === 'detecting' ? (
                      <p className="font-display text-xs font-extrabold text-[#5227CC] truncate">
                        Mendeteksi provider...
                      </p>
                    ) : row.phase === 'detected' && provider ? (
                      <div className="flex items-center gap-1.5">
                        <p className="font-display text-xs font-extrabold text-[#1A1429] truncate">
                          {provider.name}
                        </p>
                        <OriasBadge shape="cloud" tone={provider.badgeTone} size="sm">
                          Siap
                        </OriasBadge>
                      </div>
                    ) : row.phase === 'unrecognized' ? (
                      <p className="font-display text-xs font-extrabold text-[#B45309] truncate">
                        Format key belum dikenali
                      </p>
                    ) : (
                      <p className="font-display text-xs font-extrabold text-[#545A6E] truncate">
                        API Key #{idx + 1}
                      </p>
                    )}
                  </div>
                </div>

                {rows.length > 1 && (
                  <OriasTooltip placement="bottom" content="Hapus baris">
                    <button
                      type="button"
                      onClick={() => handleRemoveRow(row.rowId)}
                      aria-label={`Hapus baris input ke-${idx + 1}`}
                      className="w-7 h-7 rounded-[9px] bg-[#FFF1F2] hover:bg-[#FFE4E6] text-[#E11D48] border border-[#FECDD3] inline-flex items-center justify-center transition-colors cursor-pointer shrink-0"
                    >
                      <TrashIcon size={13} />
                    </button>
                  </OriasTooltip>
                )}
              </div>

              {/* API Key Input with Pure Eye Icon Toggle (No "Lihat" text button!) */}
              <div className="relative">
                <OriasInput
                  type={row.showKey ? 'text' : 'password'}
                  value={row.rawKey}
                  onChange={(e) => handleKeyInputChange(row.rowId, e.target.value)}
                  placeholder="AIzaSy… / sk-proj-… / sk-ant-… / gsk_…"
                  autoComplete="off"
                  spellCheck={false}
                  className="!pr-11"
                />
                <button
                  type="button"
                  onClick={() =>
                    setRows((prev) =>
                      prev.map((r) =>
                        r.rowId === row.rowId ? { ...r, showKey: !r.showKey } : r
                      )
                    )
                  }
                  aria-label={row.showKey ? 'Sembunyikan API key' : 'Tampilkan API key'}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-[10px] hover:bg-[#F3EEFF] text-[#64748B] hover:text-[#5227CC] inline-flex items-center justify-center transition-colors cursor-pointer"
                >
                  {row.showKey ? <EyeOffIcon size={16} /> : <EyeIcon size={16} />}
                </button>
              </div>

              {/* Model Dropdown (if provider already has user models) or Official Model Input + Optional Label */}
              {row.phase === 'detected' && provider && (
                <div
                  className="orias-ai-panel-in grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-0.5"
                  data-testid={`${testId}-model-step-${idx}`}
                >
                  {modelOptions.length > 0 ? (
                    <OriasDropDown
                      size="sm"
                      ariaLabel={`Pilih model ${provider.shortName}`}
                      value={row.model || modelOptions[0].value}
                      options={modelOptions}
                      onChange={(nextModel) =>
                        setRows((prev) =>
                          prev.map((r) =>
                            r.rowId === row.rowId ? { ...r, model: nextModel } : r
                          )
                        )
                      }
                      className="w-full"
                    />
                  ) : (
                    <OriasInput
                      value={row.model}
                      onChange={(e) =>
                        setRows((prev) =>
                          prev.map((r) =>
                            r.rowId === row.rowId ? { ...r, model: e.target.value } : r
                          )
                        )
                      }
                      placeholder={`Model (${provider.modelExample ?? 'id-model'})`}
                      autoComplete="off"
                      spellCheck={false}
                    />
                  )}

                  <OriasInput
                    value={row.label}
                    onChange={(e) =>
                      setRows((prev) =>
                        prev.map((r) =>
                          r.rowId === row.rowId ? { ...r, label: e.target.value } : r
                        )
                      )
                    }
                    placeholder={`Label (${provider.shortName})`}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer Submit */}
      <div className="flex items-center justify-end gap-2 pt-1">
        {onCancel && (
          <OriasButton type="button" variant="outline" size="sm" onClick={onCancel}>
            <span>Batal</span>
          </OriasButton>
        )}
        <OriasButton
          type="submit"
          variant="primary"
          size="sm"
          disabled={readyRows.length === 0}
        >
          <span>
            {readyRows.length > 1
              ? `Simpan ${readyRows.length} Kunci`
              : 'Simpan & Aktifkan'}
          </span>
        </OriasButton>
      </div>
    </form>
  );
}

/* ============================================================================
 * 3. OriasAiChatBubble — Magical-Playful Floating AI Bubble + Stacked Modals
 * ============================================================================ */

const DEFAULT_STARTER_PROMPTS = [
  'Ringkas progres habit & quest minggu ini',
  'Bantu buat rencana belajar TypeScript 7 hari',
  'Cek rasio tabungan & arus kas bulan ini',
] as const;

export interface OriasAiChatBubbleProps {
  /** Assistant display name in the Astral header */
  assistantName?: string;
  /** Render as fixed floating corner button (true) or inline inside a preview stage (false) */
  floating?: boolean;
  /** Floating corner position when `floating` is true */
  position?: 'bottom-right' | 'bottom-left';
  /** Optional custom offset classes when `floating` is true */
  floatingOffsetClassName?: string;
  /** Open state on initial mount */
  defaultOpen?: boolean;
  /** Optional initial stacked modal layer (`'none' | 'providers' | 'add-key'`) */
  defaultModalLayer?: OriasAiModalLayer;
  /** Available AI providers (defaults to 6 major BYOK providers) */
  providers?: readonly OriasAiProvider[];
  /** Optional initial API keys */
  initialApiKeys?: readonly OriasAiApiKey[];
  /** Optional initial user-configured model lists per provider */
  initialProviderModels?: Record<string, readonly string[]>;
  /** Optional initial active API key ID */
  initialActiveKeyId?: string | null;
  /** Optional localStorage key to persist user's BYOK keys automatically */
  storageKey?: string;
  /** Initial chat conversation messages (seeds the first thread when `initialThreads` is omitted) */
  initialMessages?: readonly OriasAiChatMessage[];
  /** Optional initial multi-thread list for cross-conversation switching */
  initialThreads?: readonly OriasAiChatThread[];
  /** Optional controlled thread list */
  threads?: readonly OriasAiChatThread[];
  /** Optional controlled active thread ID */
  activeThreadId?: string | null;
  /** Optional maximum number of recent messages forwarded in `payload.history` to keep context windows lean */
  maxContextMessages?: number;
  /** Quick prompt suggestions shown when chat has no user messages yet */
  starterPrompts?: readonly string[];
  /** Equipped user Chat Bubble Skin applied to both user & AI bubbles (inherits from OriasProvider when omitted) */
  chatBubbleSkin?: OriasChatBubbleSkinId | 'none';
  /** Optional separate bubble skin for AI responses (defaults to `chatBubbleSkin` so both sides match the user's equipped skin) */
  assistantBubbleSkin?: OriasChatBubbleSkinId | 'none';
  /** Render Markdown formatting (headings, bold, lists, tables, code blocks) in AI replies (default true) */
  renderMarkdown?: boolean;
  /** Optional custom async provider detector for BYOK input modal */
  onDetectProvider?: OriasAiKeyFormProps['onDetectProvider'];
  /** Optional custom model availability verifier (defaults to official provider `/models` check) */
  onVerifyModel?: OriasAiVerifyModelFn;
  /** Real AI completion handler */
  onSendMessage?: (payload: OriasAiSendPayload) => Promise<string> | string;
  onKeysChange?: (keys: readonly OriasAiApiKey[]) => void;
  onActiveKeyChange?: (activeKey: OriasAiApiKey | null) => void;
  onProviderModelsChange?: (providerId: OriasAiProviderId, models: readonly string[]) => void;
  onThreadsChange?: (threads: readonly OriasAiChatThread[]) => void;
  onActiveThreadChange?: (threadId: string) => void;
  className?: string;
  testId?: string;
}

function readStoredThreads(storageKey?: string): OriasAiChatThread[] | null {
  if (!storageKey || typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(`${storageKey}:threads`);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;
    // Only keep threads that actually contain at least one sent user message
    const valid = (parsed as OriasAiChatThread[]).filter(
      (t) => Array.isArray(t?.messages) && t.messages.some((m) => m.role === 'user')
    );
    return valid;
  } catch {
    return null;
  }
}

function readStoredKeys(storageKey?: string): OriasAiApiKey[] | null {
  if (!storageKey || typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as OriasAiApiKey[]) : null;
  } catch {
    return null;
  }
}

function readStoredModels(storageKey?: string): Record<string, readonly string[]> {
  if (!storageKey || typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(`${storageKey}:models`);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, readonly string[]>) : {};
  } catch {
    return {};
  }
}

export function OriasAiChatBubble({
  assistantName = 'Orias AI',
  floating = true,
  position = 'bottom-right',
  floatingOffsetClassName,
  defaultOpen = false,
  defaultModalLayer = 'none',
  providers = ORIAS_AI_PROVIDERS,
  initialApiKeys = [],
  initialProviderModels,
  initialActiveKeyId,
  storageKey,
  initialMessages,
  initialThreads,
  threads: controlledThreads,
  activeThreadId: controlledActiveThreadId,
  maxContextMessages,
  starterPrompts = DEFAULT_STARTER_PROMPTS,
  chatBubbleSkin: chatBubbleSkinProp,
  assistantBubbleSkin: assistantBubbleSkinProp,
  renderMarkdown = true,
  onDetectProvider,
  onVerifyModel,
  onSendMessage,
  onKeysChange,
  onActiveKeyChange,
  onProviderModelsChange,
  onThreadsChange,
  onActiveThreadChange,
  className = '',
  testId = 'orias-ai-chat-bubble',
}: OriasAiChatBubbleProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [panelView, setPanelView] = useState<'chat' | 'threads'>('chat');
  const activeUserBubbleSkin = useOriasChatBubbleSkin(chatBubbleSkinProp);
  const activeAiBubbleSkin =
    assistantBubbleSkinProp !== undefined ? assistantBubbleSkinProp : activeUserBubbleSkin;
  const [modalLayer, setModalLayer] = useState<OriasAiModalLayer>(defaultModalLayer);
  const [inspectedProviderId, setInspectedProviderId] =
    useState<OriasAiProviderId | null>(null);
  const [modelSettingsOpen, setModelSettingsOpen] = useState(false);

  const [customModelsByProvider, setCustomModelsByProvider] = useState<
    Record<string, readonly string[]>
  >(() => {
    const stored = readStoredModels(storageKey);
    const merged: Record<string, string[]> = {};
    if (initialProviderModels) {
      for (const [pid, list] of Object.entries(initialProviderModels)) {
        merged[pid] = [...list];
      }
    }
    for (const [pid, list] of Object.entries(stored)) {
      merged[pid] = [...list];
    }
    // Ensure any non-empty model already attached to initialApiKeys is registered
    for (const key of initialApiKeys) {
      if (key.model.trim()) {
        const cur = merged[key.providerId] ?? [];
        if (!cur.includes(key.model.trim())) {
          merged[key.providerId] = [...cur, key.model.trim()];
        }
      }
    }
    return merged;
  });

  const resolvedProviders = useMemo<readonly OriasAiProvider[]>(
    () =>
      providers.map((p) => {
        const custom = customModelsByProvider[p.id];
        return custom ? { ...p, models: custom } : p;
      }),
    [providers, customModelsByProvider]
  );

  const [apiKeys, setApiKeys] = useState<OriasAiApiKey[]>(() => {
    const stored = readStoredKeys(storageKey);
    return stored ?? [...initialApiKeys];
  });

  const [activeKeyId, setActiveKeyId] = useState<string | null>(() => {
    if (initialActiveKeyId !== undefined) return initialActiveKeyId;
    const stored = readStoredKeys(storageKey);
    const seed = stored ?? [...initialApiKeys];
    return seed[0]?.id ?? null;
  });

  const isControlledThreads = controlledThreads !== undefined;
  const [internalThreads, setInternalThreads] = useState<OriasAiChatThread[]>(() => {
    const stored = readStoredThreads(storageKey);
    if (stored) return stored;
    if (initialThreads && initialThreads.length > 0) return [...initialThreads];
    if (initialMessages && initialMessages.length > 0) {
      return [
        createAiChatThread({
          id: 'thread-initial',
          initialMessages,
        }),
      ];
    }
    return [];
  });

  const threads: readonly OriasAiChatThread[] = isControlledThreads
    ? controlledThreads
    : internalThreads;

  const isControlledActiveThread = controlledActiveThreadId !== undefined;
  const [internalActiveThreadId, setInternalActiveThreadId] = useState<string | null>(() => {
    const stored = readStoredThreads(storageKey);
    if (stored && stored.length > 0) return stored[0].id;
    if (initialThreads && initialThreads.length > 0) return initialThreads[0].id;
    if (initialMessages && initialMessages.length > 0) return 'thread-initial';
    return null;
  });

  const resolvedActiveThreadId: string | null = isControlledActiveThread
    ? (controlledActiveThreadId ?? null)
    : internalActiveThreadId && threads.some((t) => t.id === internalActiveThreadId)
      ? internalActiveThreadId
      : null;

  const activeThread = useMemo(
    () =>
      resolvedActiveThreadId
        ? (threads.find((t) => t.id === resolvedActiveThreadId) ?? null)
        : null,
    [threads, resolvedActiveThreadId]
  );

  const messages: readonly OriasAiChatMessage[] = activeThread?.messages ?? [];

  const commitThreads = (updater: (prev: readonly OriasAiChatThread[]) => OriasAiChatThread[]) => {
    if (isControlledThreads) {
      const next = updater(threads);
      onThreadsChange?.(next);
      return;
    }
    setInternalThreads((prev) => {
      const next = updater(prev);
      onThreadsChange?.(next);
      return next;
    });
  };

  const selectThread = (threadId: string) => {
    if (!isControlledActiveThread) setInternalActiveThreadId(threadId);
    onActiveThreadChange?.(threadId);
    setPanelView('chat');
  };

  const handleCreateNewThread = () => {
    // Open a clean unsaved canvas — thread is only added to Daftar Obrolan once the user sends a message
    if (!isControlledActiveThread) setInternalActiveThreadId(null);
    onActiveThreadChange?.('');
    setDraft('');
    setThinking(false);
    setPanelView('chat');
  };

  const handleDeleteThread = (threadId: string) => {
    let nextActiveId: string | null = resolvedActiveThreadId;
    commitThreads((prev) => {
      const filtered = prev.filter((t) => t.id !== threadId);
      if (threadId === resolvedActiveThreadId) {
        nextActiveId = filtered[0]?.id ?? null;
      }
      return filtered;
    });
    if (nextActiveId !== resolvedActiveThreadId) {
      if (!isControlledActiveThread) setInternalActiveThreadId(nextActiveId);
      if (nextActiveId) onActiveThreadChange?.(nextActiveId);
    }
  };

  const [draft, setDraft] = useState('');
  const [thinking, setThinking] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeKey = useMemo(
    () => apiKeys.find((k) => k.id === activeKeyId) ?? null,
    [apiKeys, activeKeyId]
  );

  const activeProvider = useMemo(
    () => getAiProviderById(activeKey?.providerId, resolvedProviders),
    [activeKey?.providerId, resolvedProviders]
  );

  const inspectedProvider = useMemo(
    () => getAiProviderById(inspectedProviderId, resolvedProviders),
    [inspectedProviderId, resolvedProviders]
  );

  useEffect(() => {
    if (!storageKey || typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(apiKeys));
    } catch {
      // Ignore storage errors cleanly
    }
  }, [apiKeys, storageKey]);

  useEffect(() => {
    if (!storageKey || typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(
        `${storageKey}:models`,
        JSON.stringify(customModelsByProvider)
      );
    } catch {
      // Ignore storage errors cleanly
    }
  }, [customModelsByProvider, storageKey]);

  useEffect(() => {
    if (!storageKey || isControlledThreads || typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(`${storageKey}:threads`, JSON.stringify(internalThreads));
    } catch {
      // Ignore storage errors cleanly
    }
  }, [internalThreads, storageKey, isControlledThreads]);

  const handleAddProviderModel = (providerId: OriasAiProviderId, rawModel: string) => {
    const model = rawModel.trim();
    if (!model) return;
    const currentProvider = getAiProviderById(providerId, resolvedProviders);
    const existing = currentProvider?.models ?? [];
    if (existing.includes(model)) return;

    const nextModels = [...existing, model];
    setCustomModelsByProvider((prev) => ({ ...prev, [providerId]: nextModels }));
    onProviderModelsChange?.(providerId, nextModels);

    // If any key under this provider currently has no model, assign the newly added model
    setApiKeys((prev) =>
      prev.map((k) =>
        k.providerId === providerId && !k.model ? { ...k, model } : k
      )
    );
  };

  const handleDeleteProviderModel = (providerId: OriasAiProviderId, model: string) => {
    const currentProvider = getAiProviderById(providerId, resolvedProviders);
    const existing = currentProvider?.models ?? [];
    const nextModels = existing.filter((m) => m !== model);

    setCustomModelsByProvider((prev) => ({ ...prev, [providerId]: nextModels }));
    onProviderModelsChange?.(providerId, nextModels);

    // Fallback any key using the removed model to the first remaining model
    setApiKeys((prev) =>
      prev.map((k) =>
        k.providerId === providerId && k.model === model
          ? { ...k, model: nextModels[0] ?? '' }
          : k
      )
    );
  };

  useEffect(() => {
    onKeysChange?.(apiKeys);
  }, [apiKeys, onKeysChange]);

  useEffect(() => {
    onActiveKeyChange?.(activeKey);
  }, [activeKey, onActiveKeyChange]);

  useEffect(() => {
    if (open && modalLayer === 'none' && panelView === 'chat') {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [messages, thinking, open, modalLayer, panelView]);

  const handleAddKeysBatch = (
    entries: readonly Omit<OriasAiApiKey, 'id' | 'createdAt'>[]
  ) => {
    if (entries.length === 0) return;
    const today = new Date().toISOString().slice(0, 10);
    const createdList: OriasAiApiKey[] = entries.map((entry, idx) => ({
      ...entry,
      id: `key-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
      createdAt: today,
    }));
    setApiKeys((prev) => [...createdList, ...prev]);

    // Auto-register any typed model on new keys into that provider's model list
    setCustomModelsByProvider((prev) => {
      const next: Record<string, readonly string[]> = { ...prev };
      for (const item of createdList) {
        if (!item.model) continue;
        const cur = next[item.providerId] ?? [];
        if (!cur.includes(item.model)) {
          next[item.providerId] = [...cur, item.model];
        }
      }
      return next;
    });

    setActiveKeyId(createdList[0].id);
    setInspectedProviderId(null);
    setModalLayer('providers');
  };

  const handleDeleteKey = (keyId: string) => {
    setApiKeys((prev) => {
      const next = prev.filter((k) => k.id !== keyId);
      if (activeKeyId === keyId) {
        setActiveKeyId(next[0]?.id ?? null);
      }
      return next;
    });
  };

  const handleChangeModel = (keyId: string, model: string) => {
    setApiKeys((prev) =>
      prev.map((k) => (k.id === keyId ? { ...k, model } : k))
    );
  };

  const appendMessageToThread = (
    targetThreadId: string,
    msg: OriasAiChatMessage,
    updatedLabel: string
  ) => {
    commitThreads((prev) => {
      const updated = prev.map((thread) => {
        if (thread.id !== targetThreadId) return thread;
        const nextMessages = [...thread.messages, msg];
        return {
          ...thread,
          title: deriveAiThreadTitle(nextMessages, thread.title),
          messages: nextMessages,
          updatedAt: updatedLabel,
        };
      });
      // Keep the most recently active thread at the top of the list
      const target = updated.find((t) => t.id === targetThreadId);
      if (!target) return updated;
      return [target, ...updated.filter((t) => t.id !== targetThreadId)];
    });
  };

  const sendUserMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || thinking) return;

    const timeLabel = new Date().toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
    });

    const userMsg: OriasAiChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: timeLabel,
    };

    let targetThreadId: string;
    let nextHistory: OriasAiChatMessage[];

    if (activeThread) {
      targetThreadId = activeThread.id;
      nextHistory = [...activeThread.messages, userMsg];
      appendMessageToThread(targetThreadId, userMsg, timeLabel);
    } else {
      const created = createAiChatThread({
        initialMessages: [userMsg],
        nowLabel: timeLabel,
      });
      targetThreadId = created.id;
      nextHistory = [userMsg];
      commitThreads((prev) => [created, ...prev]);
      if (!isControlledActiveThread) setInternalActiveThreadId(created.id);
      onActiveThreadChange?.(created.id);
    }

    const contextHistory = sliceAiContextHistory(nextHistory, maxContextMessages);
    setDraft('');
    setThinking(true);

    try {
      let replyText: string;
      if (onSendMessage) {
        replyText = await onSendMessage({
          message: trimmed,
          activeKey,
          provider: activeProvider,
          history: contextHistory,
          threadId: targetThreadId,
        });
      } else {
        await new Promise((r) => window.setTimeout(r, 620));
        if (!activeKey || !activeProvider) {
          replyText =
            'Belum ada API key aktif. Klik ikon kunci di kanan atas lalu ikon "+" untuk menempel API key Anda.';
        } else {
          const displayModel = formatAiModelDisplayName(activeKey.model);
          replyText = `[Simulasi · ${activeProvider.shortName} / ${displayModel}] Pesan "${trimmed}" siap diproses memakai kunci "${activeKey.label}" (${maskApiKey(activeKey.apiKey)}).`;
        }
      }

      const replyTime = new Date().toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
      });
      appendMessageToThread(
        targetThreadId,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content: replyText,
          timestamp: replyTime,
          providerId: activeProvider?.id,
          providerName: activeProvider?.shortName,
          model: activeKey?.model,
        },
        replyTime
      );
    } catch (err) {
      const errMsg =
        err instanceof Error ? err.message : 'Gagal menghubungi provider AI.';
      appendMessageToThread(
        targetThreadId,
        {
          id: `e-${Date.now()}`,
          role: 'assistant',
          content: `Terjadi kendala: ${errMsg}`,
          timestamp: timeLabel,
        },
        timeLabel
      );
    } finally {
      setThinking(false);
    }
  };

  const handleComposerKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendUserMessage(draft);
    }
  };

  const positionClasses =
    floatingOffsetClassName ??
    (position === 'bottom-left' ? 'bottom-5 left-5' : 'bottom-5 right-5');

  const panelAlignment =
    position === 'bottom-left' ? 'items-start' : 'items-end';

  const chatWindow = (
    /* Outer Legendary Archmage Grimoire Shell with Top Crest & Side Filigree Clasps */
    <div
      data-testid={`${testId}-panel`}
      className="orias-ai-panel-in relative overflow-visible p-[2.5px] rounded-[28px] shadow-[0_8px_0_rgba(59,24,153,0.34),0_28px_70px_-22px_rgba(26,20,41,0.52),0_0_0_1px_rgba(255,212,38,0.42)]"
      style={{
        background:
          'linear-gradient(135deg, #5227CC 0%, #93D2FF 36%, #FFD426 68%, #5227CC 100%)',
      }}
    >
      {/* Top Archmage Crescent & Winged Star Crest */}
      <GrimoireTopCrest />

      {/* Left & Right Enchanted Golden Side Clasps & Celestial Rune Wings */}
      <GrimoireSideOrnament side="left" />
      <GrimoireSideOrnament side="right" />

      {/* Twin Corner Twinkling Stars */}
      <Star4Glint
        size={13}
        color="#FFD426"
        className="orias-eco-star-twinkle pointer-events-none absolute -top-2 -left-2 z-30 drop-shadow-[0_2px_4px_rgba(82,39,204,0.45)]"
      />
      <Star4Glint
        size={15}
        color="#FFD426"
        className="orias-eco-star-twinkle pointer-events-none absolute -top-2 -right-2 z-30 drop-shadow-[0_2px_4px_rgba(229,184,0,0.55)]"
      />

      <div
        className="relative w-[min(404px,calc(100vw-2.5rem))] h-[548px] max-h-[calc(100vh-6.5rem)] rounded-[25.5px] overflow-hidden flex flex-col"
        style={{
          background:
            'radial-gradient(circle at 12% 20%, rgba(147,210,255,0.22), transparent 44%), radial-gradient(circle at 88% 82%, rgba(255,212,38,0.16), transparent 42%), linear-gradient(180deg, #FCF9FF 0%, #FFFFFF 48%, #F4F7FF 100%)',
        }}
      >
        {/* ====================================================================
            BASE LAYER: Enchanted Archmage Grimoire AI Chat Window
           ==================================================================== */}
        <div
          className="relative px-4 pt-4 pb-3.5 text-white shrink-0 overflow-hidden border-b border-[#FFD426]/30"
          style={{
            background:
              'linear-gradient(132deg, #160C38 0%, #371A82 52%, #15346E 100%)',
          }}
        >
          {/* Starlit Nebula & Constellation Dots */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 -right-8 w-36 h-36 rounded-full bg-[#7C5CFF]/40 blur-2xl"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 -left-8 w-32 h-32 rounded-full bg-[#49A6F2]/25 blur-2xl"
          />
          <Star4Glint
            size={9}
            color="#FFD426"
            className="orias-eco-star-twinkle pointer-events-none absolute top-2.5 right-24 opacity-85"
          />
          <Star4Glint
            size={7}
            color="#93D2FF"
            className="pointer-events-none absolute bottom-2 right-32 opacity-70"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-16 w-1 h-1 rounded-full bg-[#FFD426]/90"
          />

          <div className="relative z-10 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              {/* Enchanted Crystal Seal Avatar */}
              <span className="relative w-10 h-10 rounded-[14px] bg-gradient-to-br from-white/20 via-[#7C5AF0]/35 to-[#49A6F2]/25 border border-[#FFD426]/45 backdrop-blur-sm inline-flex items-center justify-center shrink-0 shadow-[0_0_18px_rgba(147,210,255,0.35)]">
                {activeProvider ? (
                  <OriasAiProviderLogo providerId={activeProvider.id} size={21} />
                ) : (
                  <Star4Glint size={19} color="#FFD426" />
                )}
                <Star4Glint
                  size={9}
                  color="#FFD426"
                  className="absolute -top-1.5 -right-1.5"
                />
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-sm font-extrabold text-white truncate">
                    {panelView === 'threads' ? 'Daftar Obrolan' : assistantName}
                  </h3>
                  {panelView === 'chat' && (
                    <OriasBadge
                      shape="cloud"
                      tone={activeKey ? 'glass' : 'citrine'}
                      size="sm"
                      live={Boolean(activeKey)}
                    >
                      {activeProvider ? activeProvider.shortName : 'BYOK'}
                    </OriasBadge>
                  )}
                </div>
                {panelView === 'chat' && (
                  <p
                    title={activeKey?.model || undefined}
                    className="font-mono text-[10px] font-semibold text-[#D6E6FF] truncate mt-0.5"
                  >
                    {activeKey
                      ? `${activeKey.label}${activeKey.model ? ` · ${formatAiModelDisplayName(activeKey.model)}` : ''}`
                      : 'Belum ada API key'}
                  </p>
                )}
              </div>
            </div>

            {/* Right Header Controls: [Morphing BubbleChat / Plus] [Key Vault] [X Close] */}
            <div className="flex items-center gap-1.5 shrink-0">
              <OriasTooltip
                placement="bottom"
                content={panelView === 'threads' ? 'Obrolan Baru' : 'Daftar Obrolan'}
              >
                <button
                  type="button"
                  onClick={() => {
                    if (panelView === 'threads') {
                      handleCreateNewThread();
                    } else {
                      setPanelView('threads');
                    }
                  }}
                  aria-label={
                    panelView === 'threads'
                      ? 'Buat obrolan baru'
                      : 'Keluar konteks ke daftar obrolan'
                  }
                  data-testid={
                    panelView === 'threads'
                      ? `${testId}-new-thread-btn`
                      : `${testId}-threads-btn`
                  }
                  className={`relative w-8 h-8 rounded-full border inline-flex items-center justify-center transition-all duration-200 cursor-pointer ${
                    panelView === 'threads'
                      ? 'bg-[#FFD426]/22 hover:bg-[#FFD426] border-[#FFD426]/65 text-[#FFD426] hover:text-[#1A1429]'
                      : 'bg-white/14 hover:bg-[#93D2FF]/25 border-white/25 hover:border-[#93D2FF]/70 text-white'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 inline-flex items-center justify-center transition-all duration-220 ease-[cubic-bezier(0.34,1.4,0.64,1)] ${
                      panelView === 'threads'
                        ? 'opacity-0 scale-50 rotate-90'
                        : 'opacity-100 scale-100 rotate-0'
                    }`}
                  >
                    <ChatBubbleListIcon size={15} />
                  </span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 inline-flex items-center justify-center transition-all duration-220 ease-[cubic-bezier(0.34,1.4,0.64,1)] ${
                      panelView === 'threads'
                        ? 'opacity-100 scale-100 rotate-0'
                        : 'opacity-0 scale-50 -rotate-90'
                    }`}
                  >
                    <PlusKeyIcon size={15} />
                  </span>
                </button>
              </OriasTooltip>

              <OriasTooltip placement="bottom" content="Provider">
                <button
                  type="button"
                  onClick={() => {
                    setInspectedProviderId(null);
                    setModalLayer('providers');
                  }}
                  aria-label="Buka modal provider"
                  data-testid={`${testId}-open-vault`}
                  className="relative w-8 h-8 rounded-full bg-white/14 hover:bg-[#FFD426]/25 border border-[#FFD426]/35 text-white inline-flex items-center justify-center transition-all cursor-pointer"
                >
                  <KeyVaultIcon size={15} />
                  {apiKeys.length > 0 && (
                    <span className="absolute -top-1 -right-1 min-w-[16px] h-[16px] px-1 rounded-full bg-[#FFD426] text-[#16102E] font-mono text-[9px] font-extrabold inline-flex items-center justify-center leading-none shadow-xs">
                      {apiKeys.length}
                    </span>
                  )}
                </button>
              </OriasTooltip>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Tutup bubble chat"
                data-testid={`${testId}-close-chat`}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#FFD426] border border-white/20 hover:border-[#FFD426] text-white/85 hover:text-[#1A1429] inline-flex items-center justify-center transition-all cursor-pointer"
              >
                <CloseXIcon size={14} />
              </button>
            </div>
          </div>
        </div>

        {panelView === 'threads' ? (
          /* ====================================================================
              THREADS LIST VIEW: Cross-Conversation Context Switcher
             ==================================================================== */
          <OriasScrollArea
            testId={`${testId}-threads-view`}
            surface="inset"
            edgeInset={6}
            depKey={threads.length}
            className="orias-ai-panel-in flex-1 min-h-0 flex flex-col"
            viewportClassName="flex-1 min-h-0 px-3.5 py-3.5 space-y-2.5"
          >
            {threads.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center px-6 py-10 gap-2.5">
                <span className="w-11 h-11 rounded-[16px] bg-gradient-to-br from-[#F4EEFF] to-[#EAF5FF] border border-[#DDD4FA] inline-flex items-center justify-center text-[#5227CC] shadow-xs">
                  <ChatBubbleListIcon size={20} />
                </span>
                <p className="font-display text-sm font-extrabold text-[#1A1429]">
                  Belum ada obrolan
                </p>
                <p className="text-xs text-[#64748B] max-w-[230px] leading-relaxed">
                  Klik tombol + di pojok kanan atas untuk memulai percakapan baru.
                </p>
              </div>
            ) : (
              threads.map((thread) => {
                const isCurrent = thread.id === activeThread?.id;
                const preview = getAiThreadPreview(thread.messages);
                const userTurnCount = thread.messages.filter((m) => m.role === 'user').length;

                return (
                  <div
                    key={thread.id}
                    className={`group relative rounded-[18px] border-[1.5px] transition-all duration-150 ${
                      isCurrent
                        ? 'border-[#5227CC]/55 bg-gradient-to-r from-[#F6F1FF] via-white to-[#EEF7FF] shadow-[0_3px_0_rgba(82,39,204,0.16),0_10px_22px_-16px_rgba(82,39,204,0.38)]'
                        : 'border-[#E2DAF8] bg-white/90 hover:border-[#7C5AF0]/60 hover:bg-white shadow-[0_2px_0_rgba(82,39,204,0.06)]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => selectThread(thread.id)}
                      data-testid={`${testId}-thread-${thread.id}`}
                      className="w-full text-left px-3.5 py-3 pr-10 cursor-pointer"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          aria-hidden="true"
                          className={`w-2 h-2 rounded-full shrink-0 ${
                            isCurrent
                              ? 'bg-[#5227CC] ring-4 ring-[#5227CC]/15'
                              : 'bg-[#CBD5E1] group-hover:bg-[#49A6F2]'
                          }`}
                        />
                        <p className="font-display text-[13px] font-extrabold text-[#1A1429] truncate flex-1">
                          {thread.title}
                        </p>
                        {isCurrent && (
                          <OriasBadge shape="cloud" tone="amethyst" size="sm">
                            Aktif
                          </OriasBadge>
                        )}
                      </div>

                      {preview && (
                        <p className="mt-1.5 text-[11.5px] text-[#5B6178] line-clamp-2 leading-relaxed">
                          {preview}
                        </p>
                      )}

                      <div className="mt-2 flex items-center gap-2 font-mono text-[10px] text-[#8B92A8]">
                        <span>{thread.updatedAt}</span>
                        {userTurnCount > 0 && (
                          <>
                            <span>·</span>
                            <span>{userTurnCount} pesan</span>
                          </>
                        )}
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteThread(thread.id);
                      }}
                      aria-label={`Hapus obrolan ${thread.title}`}
                      title="Hapus obrolan"
                      data-testid={`${testId}-delete-thread-${thread.id}`}
                      className="absolute top-2.5 right-2.5 w-7 h-7 rounded-[10px] text-[#94A3B8] hover:text-[#E11D48] hover:bg-[#FFF1F2] inline-flex items-center justify-center opacity-70 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 transition-all cursor-pointer"
                    >
                      <TrashIcon size={13.5} />
                    </button>
                  </div>
                );
              })
            )}
          </OriasScrollArea>
        ) : (
          <>
            {/* Gentle prompt if no API key exists yet */}
            {!activeKey && (
              <div className="relative z-10 mx-3.5 mt-3 rounded-[16px] bg-gradient-to-r from-[#FFFBEB] to-[#FEF3C7]/75 border border-[#FDE68A] px-3.5 py-2 flex items-center justify-between gap-2 shrink-0">
                <p className="font-mono text-[10.5px] font-bold text-[#92400E]">
                  ✦ Tambahkan API key untuk mulai chat.
                </p>
                <button
                  type="button"
                  onClick={() => setModalLayer('add-key')}
                  className="font-display text-[11px] font-extrabold text-[#5227CC] hover:underline shrink-0 cursor-pointer"
                >
                  + Tambah
                </button>
              </div>
            )}

            {/* Scrollable Enchanted Grimoire Message Canvas */}
            <OriasScrollArea
              surface="inset"
              edgeInset={6}
              depKey={activeThread?.messages.length ?? 0}
              className="flex-1 min-h-0 flex flex-col"
              viewportClassName="relative flex-1 min-h-0 px-4 py-3.5 space-y-3"
            >
          {/* Sacred Celestial Astrolabe Watermark + Subtle Inner Left/Right Rune Margin Rails */}
          <div aria-hidden="true" className="pointer-events-none sticky top-0 h-0 overflow-visible">
            <svg
              width="210"
              height="210"
              viewBox="0 0 210 210"
              fill="none"
              className="mx-auto mt-16 opacity-[0.065]"
            >
              <circle cx="105" cy="105" r="94" stroke="#5227CC" strokeWidth="1.4" strokeDasharray="6 6" />
              <circle cx="105" cy="105" r="72" stroke="#49A6F2" strokeWidth="1.1" />
              <polygon
                points="105,18 166,44 192,105 166,166 105,192 44,166 18,105 44,44"
                stroke="#5227CC"
                strokeWidth="1.2"
              />
              <path
                d="M 105 42 L 116 94 L 168 105 L 116 116 L 105 168 L 94 116 L 42 105 L 94 94 Z"
                stroke="#FFD426"
                strokeWidth="1.5"
              />
            </svg>
          </div>

          {/* Inner Delicate Side Margin Constellation Lines */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 bottom-3 left-1.5 w-[1px] bg-gradient-to-b from-transparent via-[#7C5AF0]/25 to-transparent"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 bottom-3 right-1.5 w-[1px] bg-gradient-to-b from-transparent via-[#49A6F2]/25 to-transparent"
          />

          <div className="relative z-10 space-y-3.5">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              const resolvedMsgSkin = isUser ? activeUserBubbleSkin : activeAiBubbleSkin;
              const useSkinnedBubble = resolvedMsgSkin !== 'none';

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  {useSkinnedBubble ? (
                    <OriasChatBubbleSkin
                      skin={resolvedMsgSkin}
                      align={isUser ? 'right' : 'left'}
                      animated
                      className="max-w-[90%]"
                    >
                      {!isUser && renderMarkdown ? (
                        <OriasMarkdownContent content={msg.content} />
                      ) : (
                        <p className="whitespace-pre-wrap break-words text-[13px] leading-relaxed">
                          {msg.content}
                        </p>
                      )}
                    </OriasChatBubbleSkin>
                  ) : (
                    <div
                      className={`relative max-w-[87%] rounded-[20px] px-3.5 py-2.5 text-[13px] leading-relaxed ${
                        isUser
                          ? 'bg-gradient-to-br from-[#5227CC] via-[#4C3CE5] to-[#2B6EF2] text-white rounded-br-[6px] border border-white/25 shadow-[0_12px_24px_-14px_rgba(82,39,204,0.68)]'
                          : 'bg-white/95 border border-[#DDD4FA] border-l-[3px] border-l-[#7C5AF0]/70 text-[#1A1429] rounded-bl-[6px] shadow-[0_10px_22px_-16px_rgba(82,39,204,0.3)]'
                      }`}
                    >
                      {!isUser && (
                        <Star4Glint
                          size={8}
                          color="#FFD426"
                          className="pointer-events-none absolute -top-1 -right-1 opacity-85"
                        />
                      )}
                      {!isUser && renderMarkdown ? (
                        <OriasMarkdownContent content={msg.content} />
                      ) : (
                        <p className="whitespace-pre-wrap break-words">{msg.content}</p>
                      )}
                    </div>
                  )}
                  <div className="flex items-center gap-1.5 mt-1.5 px-1">
                    {!isUser && msg.providerName && (
                      <span
                        title={msg.model || undefined}
                        className="font-mono text-[9.5px] font-bold text-[#5227CC]"
                      >
                        {msg.providerName}
                        {msg.model ? ` · ${formatAiModelDisplayName(msg.model)}` : ''}
                      </span>
                    )}
                    {msg.timestamp && (
                      <span className="font-mono text-[9.5px] font-medium text-[#94A3B8]">
                        {msg.timestamp}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}

            {thinking && (
              <div className="flex items-start">
                {activeAiBubbleSkin !== 'none' ? (
                  <OriasChatBubbleSkin skin={activeAiBubbleSkin} align="left" animated>
                    <div className="inline-flex items-center gap-1.5 py-0.5">
                      {[0, 1, 2].map((idx) => (
                        <Star4Glint
                          key={idx}
                          size={10}
                          color={idx === 1 ? '#FFD426' : idx === 2 ? '#49A6F2' : '#5227CC'}
                          className="orias-ai-think-star"
                        />
                      ))}
                    </div>
                  </OriasChatBubbleSkin>
                ) : (
                  <div className="rounded-[20px] rounded-bl-[6px] bg-white/95 border border-[#DDD4FA] px-3.5 py-2.5 inline-flex items-center gap-1.5 shadow-2xs">
                    {[0, 1, 2].map((idx) => (
                      <Star4Glint
                        key={idx}
                        size={10}
                        color={idx === 1 ? '#FFD426' : idx === 2 ? '#49A6F2' : '#5227CC'}
                        className="orias-ai-think-star"
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </OriasScrollArea>

        {/* Enchanted Spell-Scribe Composer */}
        <div
          className="relative p-3 border-t border-[#5227CC]/15 shrink-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(246,242,255,0.92) 0%, rgba(255,255,255,0.95) 50%, rgba(240,248,255,0.92) 100%)',
          }}
        >
          {/* Miniature Centered Gold Diamond Filigree on Divider */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-[5px] left-1/2 -translate-x-1/2 w-2.5 h-2.5 rotate-45 rounded-[2px] bg-[#FFD426] border border-[#5227CC]/45"
          />
          <div className="flex items-center gap-2 rounded-[18px] bg-white border-[1.5px] border-[#D5CCF5] focus-within:border-[#5227CC] focus-within:ring-2 focus-within:ring-[#5227CC]/18 pl-3.5 pr-2 py-1.5 transition-all shadow-[inset_0_1px_2px_rgba(26,20,41,0.03)]">
            <textarea
              rows={1}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={handleComposerKeyDown}
              placeholder={
                activeProvider
                  ? `Tanya ${activeProvider.shortName}...`
                  : 'Tulis mantra pertanyaanmu...'
              }
              aria-label="Ketik pesan ke asisten AI"
              className="block flex-1 resize-none bg-transparent text-[13px] text-[#1A1429] placeholder:text-[#94A3B8] focus:outline-none max-h-24 leading-[22px] py-[7px]"
            />
            <button
              type="button"
              disabled={!draft.trim() || thinking}
              onClick={() => void sendUserMessage(draft)}
              aria-label="Kirim pesan"
              className="w-9 h-9 rounded-[13px] disabled:opacity-40 disabled:cursor-not-allowed text-white inline-flex items-center justify-center transition-all hover:scale-105 active:scale-95 cursor-pointer shrink-0 shadow-[0_4px_0_rgba(59,24,153,0.45),0_8px_18px_-8px_rgba(82,39,204,0.65)]"
              style={{
                background:
                  'linear-gradient(135deg, #5227CC 0%, #3B55E6 65%, #38BDF8 100%)',
              }}
            >
              <SendSparkIcon size={15} />
            </button>
          </div>
        </div>
          </>
        )}

        {/* ====================================================================
            OVERLAY MODAL 1: "Provider" (Logo + Cloud Badge Only -> Click for Detail)
            Exact same size overlaying the chat bubble (`absolute inset-0`)
           ==================================================================== */}
        {modalLayer !== 'none' && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Daftar provider"
            data-testid={`${testId}-modal-providers`}
            className="orias-ai-panel-in absolute inset-0 z-20 flex flex-col"
            style={{
              background:
                'radial-gradient(circle at 88% 18%, rgba(147,210,255,0.22), transparent 44%), radial-gradient(circle at 12% 88%, rgba(255,212,38,0.14), transparent 42%), linear-gradient(180deg, #FFFFFF 0%, #FAF8FF 100%)',
            }}
          >
            {/* Prism Crystal Modal Header */}
            <div
              className="px-4 py-3.5 border-b border-[#E3EBFA] flex items-center justify-between gap-2 shrink-0"
              style={{
                background:
                  'linear-gradient(120deg, #F4F0FF 0%, #EDF6FF 58%, #FFFBE6 100%)',
              }}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                {inspectedProvider ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setModelSettingsOpen(false);
                        setInspectedProviderId(null);
                      }}
                      aria-label="Kembali ke daftar provider"
                      className="w-8 h-8 rounded-full bg-white/95 border border-[#D8CEFA] hover:border-[#5227CC] text-[#5227CC] inline-flex items-center justify-center transition-colors cursor-pointer shrink-0 shadow-2xs"
                    >
                      <BackArrowIcon size={14} />
                    </button>
                    <OriasAiProviderLogo providerId={inspectedProvider.id} size={19} />
                    <h4 className="font-display text-sm font-extrabold text-[#1A1429] truncate">
                      {inspectedProvider.name}
                    </h4>
                  </>
                ) : (
                  <>
                    <span className="w-8 h-8 rounded-[11px] bg-white border border-[#D8CEFA] text-[#5227CC] inline-flex items-center justify-center shrink-0 shadow-2xs">
                      <KeyVaultIcon size={15} />
                    </span>
                    <h4 className="font-display text-sm font-extrabold text-[#1A1429] truncate">
                      Provider
                    </h4>
                  </>
                )}
              </div>

              {/* Right Controls: [Gear Model Settings (on provider page)] [+ Add Key] [X Close] */}
              <div className="flex items-center gap-1.5 shrink-0">
                {inspectedProvider && (
                  <OriasTooltip placement="bottom" content="Pengaturan Model">
                    <button
                      type="button"
                      onClick={() => setModelSettingsOpen((prev) => !prev)}
                      aria-label={`Pengaturan model ${inspectedProvider.name}`}
                      aria-pressed={modelSettingsOpen}
                      data-testid={`${testId}-open-model-settings`}
                      className={`w-8 h-8 rounded-full inline-flex items-center justify-center transition-all cursor-pointer ${
                        modelSettingsOpen
                          ? 'bg-[#5227CC] text-white shadow-[0_8px_16px_-8px_rgba(82,39,204,0.65)]'
                          : 'bg-white/90 border border-[#D8CEFA] hover:border-[#5227CC] text-[#5227CC]'
                      }`}
                    >
                      <SettingsGearIcon size={15} />
                    </button>
                  </OriasTooltip>
                )}

                <OriasTooltip placement="bottom" content="Tambah API Key">
                  <button
                    type="button"
                    onClick={() => setModalLayer('add-key')}
                    aria-label="Tambah API key baru"
                    data-testid={`${testId}-open-add-key`}
                    className="w-8 h-8 rounded-full text-white inline-flex items-center justify-center transition-transform hover:scale-105 active:scale-95 cursor-pointer shadow-[0_8px_16px_-8px_rgba(82,39,204,0.65)]"
                    style={{
                      background:
                        'linear-gradient(135deg, #5227CC 0%, #49A6F2 100%)',
                    }}
                  >
                    <PlusKeyIcon size={15} />
                  </button>
                </OriasTooltip>

                <button
                  type="button"
                  onClick={() => {
                    setModelSettingsOpen(false);
                    setInspectedProviderId(null);
                    setModalLayer('none');
                  }}
                  aria-label="Tutup modal provider"
                  data-testid={`${testId}-close-providers`}
                  className="w-8 h-8 rounded-full bg-white/90 border border-[#D8E2F5] hover:border-[#5227CC] text-[#545A6E] hover:text-[#1A1429] inline-flex items-center justify-center transition-colors cursor-pointer"
                >
                  <CloseXIcon size={13} />
                </button>
              </div>
            </div>

            {/* Modal 1 Body */}
            <OriasScrollArea
              surface="inset"
              edgeInset={6}
              className="flex-1 min-h-0 flex flex-col"
              viewportClassName="flex-1 min-h-0 p-4"
            >
              <OriasAiKeyVault
                apiKeys={apiKeys}
                activeKeyId={activeKeyId}
                providers={resolvedProviders}
                inspectedProviderId={inspectedProviderId}
                onInspectProvider={(nextId) => {
                  setModelSettingsOpen(false);
                  setInspectedProviderId(nextId);
                }}
                modelSettingsOpen={modelSettingsOpen}
                onToggleModelSettings={setModelSettingsOpen}
                onAddProviderModel={handleAddProviderModel}
                onDeleteProviderModel={handleDeleteProviderModel}
                onVerifyModel={onVerifyModel}
                onSelectKey={(id) => {
                  setActiveKeyId(id);
                  setModelSettingsOpen(false);
                  setInspectedProviderId(null);
                  setModalLayer('none');
                }}
                onDeleteKey={handleDeleteKey}
                onChangeModel={handleChangeModel}
                onRequestAddKey={() => setModalLayer('add-key')}
                compact
                testId={`${testId}-vault`}
              />
            </OriasScrollArea>
          </div>
        )}

        {/* ====================================================================
            OVERLAY MODAL 2: Multi-Row Auto-Detect BYOK Form
            Exact same size overlaying Modal 1 (`absolute inset-0`)
           ==================================================================== */}
        {modalLayer === 'add-key' && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Tambah API key"
            data-testid={`${testId}-modal-add-key`}
            className="orias-ai-panel-in absolute inset-0 z-30 flex flex-col"
            style={{
              background:
                'radial-gradient(circle at 15% 15%, rgba(147,210,255,0.2), transparent 44%), radial-gradient(circle at 86% 85%, rgba(255,212,38,0.14), transparent 40%), linear-gradient(180deg, #FFFFFF 0%, #FAF8FF 100%)',
            }}
          >
            <div
              className="px-4 py-3.5 border-b border-[#E3EBFA] flex items-center justify-between gap-2 shrink-0"
              style={{
                background:
                  'linear-gradient(120deg, #F4F0FF 0%, #EDF6FF 58%, #FFFBE6 100%)',
              }}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={() => setModalLayer('providers')}
                  aria-label="Kembali ke provider"
                  className="w-8 h-8 rounded-full bg-white/95 border border-[#D8CEFA] hover:border-[#5227CC] text-[#5227CC] inline-flex items-center justify-center transition-colors cursor-pointer shrink-0 shadow-2xs"
                >
                  <BackArrowIcon size={14} />
                </button>
                <h4 className="font-display text-sm font-extrabold text-[#1A1429] truncate">
                  Tambah API Key
                </h4>
              </div>

              <button
                type="button"
                onClick={() => setModalLayer('providers')}
                aria-label="Tutup modal tambah API key"
                data-testid={`${testId}-close-add-key`}
                className="w-8 h-8 rounded-full bg-white/90 border border-[#D8E2F5] hover:border-[#5227CC] text-[#545A6E] hover:text-[#1A1429] inline-flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <CloseXIcon size={13} />
              </button>
            </div>

            <OriasScrollArea
              surface="inset"
              edgeInset={6}
              className="flex-1 min-h-0 flex flex-col"
              viewportClassName="flex-1 min-h-0 p-4"
            >
              <OriasAiKeyForm
                providers={resolvedProviders}
                onDetectProvider={onDetectProvider}
                onSubmitKeys={handleAddKeysBatch}
                onCancel={() => setModalLayer('providers')}
                testId={`${testId}-form`}
              />
            </OriasScrollArea>
          </div>
        )}
      </div>
    </div>
  );

  // Floating Enchanted Witch-Hat Oracle Orb Trigger
  const triggerButton = (
    <OriasTooltip
      placement={position === 'bottom-left' ? 'right' : 'left'}
      content={
        open
          ? `Tutup ${assistantName}`
          : activeProvider
            ? `${assistantName} · ${activeProvider.shortName}`
            : `Buka ${assistantName}`
      }
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? `Tutup ${assistantName}` : `Buka ${assistantName}`}
        data-testid={`${testId}-trigger`}
        className="group relative inline-flex items-center justify-center bg-transparent border-0 p-0 cursor-pointer transition-transform duration-250 hover:-translate-y-1.5 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD426] rounded-full"
      >
        <ArchmageOracleOrb open={open} active={Boolean(activeKey)} size={66} />
      </button>
    </OriasTooltip>
  );

  if (floating) {
    return (
      <div
        data-testid={testId}
        className={`fixed z-50 flex flex-col gap-3 ${panelAlignment} ${positionClasses} ${className}`}
      >
        {open && chatWindow}
        {triggerButton}
      </div>
    );
  }

  return (
    <div
      data-testid={testId}
      className={`inline-flex flex-col gap-3 ${panelAlignment} ${className}`}
    >
      {open && chatWindow}
      {triggerButton}
    </div>
  );
}
