import {
  ClayActiveAura,
  ClayShadow,
  ClaySpark,
  type ClayIconFn,
} from './clayShared';

/** Mini 3D clay heart used as generative hover satellites for Favorit (`heart`) */
function MiniClayHeart({
  uid,
  grad,
  cx,
  cy,
  scale = 1,
}: {
  uid: string;
  grad: string;
  cx: number;
  cy: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      <path
        d="M0 7.4 C0 7.4 -8 2.4 -8 -3 C-8 -6.2 -5.6 -8.4 -2.8 -8.4 C-1.2 -8.4 -0.3 -7.4 0 -6.4 C0.3 -7.4 1.2 -8.4 2.8 -8.4 C5.6 -8.4 8 -6.2 8 -3 C8 2.4 0 7.4 0 7.4 Z"
        fill={`url(#${uid}-${grad}-base)`}
        transform="translate(0 1)"
        opacity="0.48"
      />
      <path
        d="M0 7 C0 7 -8 2 -8 -3.4 C-8 -6.6 -5.6 -8.8 -2.8 -8.8 C-1.2 -8.8 -0.3 -7.8 0 -6.8 C0.3 -7.8 1.2 -8.8 2.8 -8.8 C5.6 -8.8 8 -6.6 8 -3.4 C8 2 0 7 0 7 Z"
        fill={`url(#${uid}-${grad})`}
        stroke={`url(#${uid}-rim)`}
        strokeWidth="1.1"
      />
      <circle cx="-3.4" cy="-4.6" r="1.3" fill="#FFFFFF" opacity="0.88" />
    </g>
  );
}

/**
 * 18 Social & Communication Icons — Orias 3.5 Ultra-HD Tactile Clay + Frosted Glass 3D.
 * Strict State-Aware Choreography:
 * - IDLE + Hover: Delightful human storytelling (gift lid lifts with sparks, heart swells with
 *   mini hearts, bell swings with alert stars, mail peeks golden letter, masks fan apart).
 * - CLICK ACTIVE: Hover locks OFF (`data-orias-active="true"`) so satellites smoothly converge
 *   back into the calm, unified Luminous Glacial Ice sculpted icon!
 */
export const SOCIAL_CLAY_ICONS: Record<string, ClayIconFn> = {
  /* ==================== 1. USER (Profil — Head Lifts & Greeting Sparks Bloom on Hover) ==================== */
  user: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.6} rx={20} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={43} cy={20} r={4.8} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <circle cx="21" cy="21" r="3.2" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
      </g>

      <g key={animKey} className={active ? 'orias-ico-home-lift' : undefined}>
        {/* Sculpted Amethyst Cloak Shoulders */}
        <g className="orias-ch orias-ch-pop">
          <path
            d="M11.5 52.8 C11.5 41.6 20 35.6 32 35.6 C44 35.6 52.5 41.6 52.5 52.8 C52.5 55.4 50.4 56.6 47.4 56.6 H16.6 C13.6 56.6 11.5 55.4 11.5 52.8 Z"
            fill={`url(#${uid}-amethyst-base)`}
          />
          <path
            d="M11.5 50.6 C11.5 39.4 20 33.4 32 33.4 C44 33.4 52.5 39.4 52.5 50.6 C52.5 53.2 50.4 54.4 47.4 54.4 H16.6 C13.6 54.4 11.5 53.2 11.5 50.6 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.4"
          />
          <path d="M16.8 46.8 C18.4 42.2 21.8 39.2 26 38" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.64" />
          {/* Golden Cloak Clasp Gem */}
          <circle cx="32" cy="41.4" r="3.6" fill="#2A106B" opacity="0.22" transform="translate(0 0.8)" />
          <circle cx="32" cy="40.8" r="3.4" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
          <circle cx="31" cy="39.8" r="1.1" fill="#FFFFFF" opacity="0.9" />
        </g>

        {/* Plump Porcelain-Cream Sculpted Head */}
        <g className="orias-ch orias-ch-lift">
          <circle cx="32" cy="23.6" r="12.2" fill="#2A106B" opacity="0.18" transform="translate(0 1.4)" />
          <circle cx="32" cy="22.8" r="12.2" fill={`url(#${uid}-cream-base)`} />
          <circle cx="32" cy="21.4" r="12.2" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.35" />
          <path d="M23.8 16.4 A9.2 9.2 0 0 1 32.8 12.2" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.9" />
          {/* Subtle Cute Blush Cheeks */}
          <ellipse cx="25.8" cy="24.2" rx="2.4" ry="1.5" fill={`url(#${uid}-coral)`} opacity="0.38" />
          <ellipse cx="38.2" cy="24.2" rx="2.4" ry="1.5" fill={`url(#${uid}-coral)`} opacity="0.38" />
        </g>
      </g>

      {active && <ClaySpark key={`sp-${animKey}`} uid={uid} cx={52} cy={14.5} r={5.2} className="orias-ico-pop-badge" />}
    </g>
  ),

  /* ==================== 2. USERS (Tim — Buddies Fan Out & Leader Lifts on Hover) ==================== */
  users: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.6} rx={23} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-up">
        <ClaySpark uid={uid} cx={32} cy={16} r={4.8} />
      </g>

      {/* Left Ice Buddy */}
      <g className="orias-ch orias-ch-nudge-left">
        <g key={`l-${animKey}`} className={active ? 'orias-ico-slide-left' : undefined}>
          <path d="M6.4 49.4 C6.4 42.2 11.2 38.2 17.8 38.2 C23.6 38.2 27.6 41.8 27.6 49.4 C27.6 51.4 26 52.4 24 52.4 H10 C8 52.4 6.4 51.4 6.4 49.4 Z" fill={`url(#${uid}-ice-base)`} transform="translate(0 1.6)" />
          <path d="M6.4 48 C6.4 40.8 11.2 36.8 17.8 36.8 C23.6 36.8 27.6 40.4 27.6 48 C27.6 50 26 51 24 51 H10 C8 51 6.4 50 6.4 48 Z" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <circle cx="17.2" cy="27.4" r="7.8" fill={`url(#${uid}-cream-base)`} transform="translate(0 1.1)" />
          <circle cx="17.2" cy="26.4" r="7.8" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
        </g>
      </g>

      {/* Right Coral Buddy */}
      <g className="orias-ch orias-ch-nudge-right">
        <g key={`r-${animKey}`} className={active ? 'orias-ico-slide-right' : undefined}>
          <path d="M36.4 49.4 C36.4 41.8 40.4 38.2 46.2 38.2 C52.8 38.2 57.6 42.2 57.6 49.4 C57.6 51.4 56 52.4 54 52.4 H40 C38 52.4 36.4 51.4 36.4 49.4 Z" fill={`url(#${uid}-coral-base)`} transform="translate(0 1.6)" />
          <path d="M36.4 48 C36.4 40.4 40.4 36.8 46.2 36.8 C52.8 36.8 57.6 40.8 57.6 48 C57.6 50 56 51 54 51 H40 C38 51 36.4 50 36.4 48 Z" fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <circle cx="46.8" cy="27.4" r="7.8" fill={`url(#${uid}-cream-base)`} transform="translate(0 1.1)" />
          <circle cx="46.8" cy="26.4" r="7.8" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
        </g>
      </g>

      {/* Center Hero Amethyst Leader */}
      <g className="orias-ch orias-ch-lift">
        <g key={`c-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
          <path d="M16.2 53.6 C16.2 43.2 22.8 37.8 32 37.8 C41.2 37.8 47.8 43.2 47.8 53.6 C47.8 55.6 46 56.8 43.6 56.8 H20.4 C18 56.8 16.2 55.6 16.2 53.6 Z" fill={`url(#${uid}-amethyst-base)`} />
          <path d="M16.2 51.4 C16.2 41 22.8 35.6 32 35.6 C41.2 35.6 47.8 41 47.8 51.4 C47.8 53.4 46 54.6 43.6 54.6 H20.4 C18 54.6 16.2 53.4 16.2 51.4 Z" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
          <path d="M21 48.2 C22.6 43.6 25.4 41 29.2 39.8" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />
          <circle cx="32" cy="24.2" r="10.2" fill={`url(#${uid}-cream-base)`} transform="translate(0 1.2)" />
          <circle cx="32" cy="23" r="10.2" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
          <path d="M25.4 18.4 A7.6 7.6 0 0 1 32.8 15" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.9" />
        </g>
      </g>

      {active && <ClaySpark key={`sp-${animKey}`} uid={uid} cx={53} cy={14} r={5} className="orias-ico-pop-badge" />}
    </g>
  ),

  /* ==================== 3. USER-PLUS (Ikuti — Mint + Badge Pops & Welcome Sparks Bloom on Hover) ==================== */
  'user-plus': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={31} cy={57.6} rx={20} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={42} cy={20} r={4.8} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <circle cx="19" cy="21" r="3" fill={`url(#${uid}-mint)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
      </g>

      <g key={animKey} className={active ? 'orias-clay-pop' : undefined}>
        <g className="orias-ch orias-ch-lift">
          <path d="M9.6 52.6 C9.6 41.8 17.2 36 27.6 36 C38 36 45.2 41.8 45.2 52.6 C45.2 55 43.4 56.2 40.6 56.2 H14.2 C11.4 56.2 9.6 55 9.6 52.6 Z" fill={`url(#${uid}-amethyst-base)`} />
          <path d="M9.6 50.4 C9.6 39.6 17.2 33.8 27.6 33.8 C38 33.8 45.2 39.6 45.2 50.4 C45.2 52.8 43.4 54 40.6 54 H14.2 C11.4 54 9.6 52.8 9.6 50.4 Z" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
          <path d="M14.6 46.8 C16.2 42.4 19.2 39.6 22.8 38.4" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.64" />
          <circle cx="27.6" cy="23.2" r="11" fill={`url(#${uid}-cream-base)`} transform="translate(0 1.2)" />
          <circle cx="27.6" cy="21.8" r="11" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.35" />
          <path d="M20.6 17.2 A8.2 8.2 0 0 1 28.4 13.6" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.9" />
        </g>

        {/* Plump Floating 3D Mint + Charm Badge */}
        <g className="orias-ch orias-ch-pop">
          <g className={active ? 'orias-ico-pop-badge' : undefined}>
            <circle cx="47.2" cy="45.2" r="10.4" fill={`url(#${uid}-mint-base)`} />
            <circle cx="47.2" cy="43.4" r="10.4" fill={`url(#${uid}-mint)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
            <path d="M47.2 38.2 V48.6 M42 43.4 H52.4" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" />
          </g>
        </g>
      </g>
    </g>
  ),

  /* ==================== 4. USER-CHECK (Mengikuti — Golden Verified Badge Pops on Hover) ==================== */
  'user-check': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={31} cy={57.6} rx={20} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={42} cy={20} r={5} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-up">
        <circle cx="28" cy="15" r="3" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
      </g>

      <g key={animKey} className={active ? 'orias-clay-pop' : undefined}>
        <g className="orias-ch orias-ch-lift">
          <path d="M9.6 52.6 C9.6 41.8 17.2 36 27.6 36 C38 36 45.2 41.8 45.2 52.6 C45.2 55 43.4 56.2 40.6 56.2 H14.2 C11.4 56.2 9.6 55 9.6 52.6 Z" fill={`url(#${uid}-amethyst-base)`} />
          <path d="M9.6 50.4 C9.6 39.6 17.2 33.8 27.6 33.8 C38 33.8 45.2 39.6 45.2 50.4 C45.2 52.8 43.4 54 40.6 54 H14.2 C11.4 54 9.6 52.8 9.6 50.4 Z" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
          <path d="M14.6 46.8 C16.2 42.4 19.2 39.6 22.8 38.4" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.64" />
          <circle cx="27.6" cy="23.2" r="11" fill={`url(#${uid}-cream-base)`} transform="translate(0 1.2)" />
          <circle cx="27.6" cy="21.8" r="11" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.35" />
          <path d="M20.6 17.2 A8.2 8.2 0 0 1 28.4 13.6" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.9" />
        </g>

        {/* Plump Floating 3D Gold Verified Check Badge */}
        <g className="orias-ch orias-ch-pop">
          <g className={active ? 'orias-ico-pop-badge' : undefined}>
            <circle cx="47.2" cy="45.2" r="10.4" fill={`url(#${uid}-gold-base)`} />
            <circle cx="47.2" cy="43.4" r="10.4" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
            <path d="M42.4 43.6 L45.8 47 L52.2 40.2" fill="none" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      </g>
    </g>
  ),

  /* ==================== 5. MESSAGE-CIRCLE (Obrolan — Bubble Lifts & Typing Beads Pop on Hover) ==================== */
  'message-circle': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.6} rx={19} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={19} r={4.8} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <circle cx="20" cy="20" r="3.4" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
      </g>

      <g key={animKey} className={active ? 'orias-clay-pop' : undefined}>
        <g className="orias-ch orias-ch-lift">
          {/* 3D Extruded Amethyst Speech Bubble */}
          <path
            d="M32 13 C45.8 13 55.6 21.4 55.6 32.4 C55.6 43.4 45.8 51.8 32 51.8 C27.8 51.8 23.8 50.9 20.4 49.4 L10.6 54.4 C9.4 55 8.2 53.8 8.8 52.6 L12.8 43.6 C9.8 40.4 8.4 36.6 8.4 32.4 C8.4 21.4 18.2 13 32 13 Z"
            fill={`url(#${uid}-amethyst-base)`}
          />
          <path
            d="M32 10.6 C45.8 10.6 55.6 19 55.6 30 C55.6 41 45.8 49.4 32 49.4 C27.8 49.4 23.8 48.5 20.4 47 L10.6 52 C9.4 52.6 8.2 51.4 8.8 50.2 L12.8 41.2 C9.8 38 8.4 34.2 8.4 30 C8.4 19 18.2 10.6 32 10.6 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.45"
          />
          {/* Specular Top-Left Glossy Sweep */}
          <path d="M16 21.2 C18.8 16.8 24.4 14.4 31.4 14.2" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.72" />

          {/* 3 Tactile 3D Chat Beads */}
          <g className="orias-ch orias-ch-pop">
            <circle cx="22.4" cy="31.2" r="3.8" fill="#2A106B" opacity="0.22" />
            <circle cx="22.4" cy="30.4" r="3.8" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" className={active ? 'orias-ico-chat-dot' : undefined} />

            <circle cx="32" cy="31.2" r="3.8" fill="#2A106B" opacity="0.22" />
            <circle cx="32" cy="30.4" r="3.8" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" className={active ? 'orias-ico-chat-dot' : undefined} style={active ? { animationDelay: '75ms' } : undefined} />

            <circle cx="41.6" cy="31.2" r="3.8" fill="#2A106B" opacity="0.22" />
            <circle cx="41.6" cy="30.4" r="3.8" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" className={active ? 'orias-ico-chat-dot' : undefined} style={active ? { animationDelay: '150ms' } : undefined} />
          </g>
        </g>
      </g>
    </g>
  ),

  /* ==================== 6. MAIL (Surel — Golden Letter Peeks Out of Envelope on Hover) ==================== */
  mail: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={56.6} rx={22} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={19} r={4.6} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <MiniClayHeart uid={uid} grad="coral" cx={21} cy={20} scale={0.55} />
      </g>

      {/* Back Envelope Cavity */}
      <rect x="8.2" y="21.6" width="47.6" height="32.4" rx="9" fill={`url(#${uid}-amethyst-base)`} />
      <rect x="8.2" y="19.4" width="47.6" height="32.4" rx="9" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />

      {/* Peeking Golden Letter Card */}
      <g className="orias-ch orias-ch-folder-files">
        <g key={`ltr-${animKey}`} className={active ? 'orias-ico-slide-up' : undefined}>
          <rect x="15.2" y="12.6" width="33.6" height="23" rx="6" fill={`url(#${uid}-gold-base)`} transform="translate(0 1.4)" />
          <rect x="15.2" y="11.4" width="33.6" height="23" rx="6" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <rect x="20.6" y="16.4" width="16.8" height="3.2" rx="1.6" fill="#FFFFFF" opacity="0.88" />
          <rect x="20.6" y="21.8" width="11.2" height="2.8" rx="1.4" fill="#FFFFFF" opacity="0.62" />
        </g>
      </g>

      {/* Front Frosted & Amethyst Envelope Pocket Flap */}
      <g className="orias-ch orias-ch-origin-bottom orias-ch-folder-flap">
        <path
          d="M8.6 26.8 L32 41.2 L55.4 26.8 V42.8 C55.4 47.8 51.4 51.8 46.4 51.8 H17.6 C12.6 51.8 8.6 47.8 8.6 42.8 Z"
          fill={`url(#${uid}-glass-tint)`}
          stroke={`url(#${uid}-rim)`}
          strokeWidth="1.3"
        />
        <path d="M12.2 26.8 L32 39 L51.8 26.8" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.62" />
      </g>

      {/* Plump Coral Wax Seal Medallion */}
      <g className="orias-ch orias-ch-pop">
        <g key={`seal-${animKey}`} className={active ? 'orias-ico-pop-badge' : undefined}>
          <circle cx="32" cy="39.8" r="7.4" fill="#2A106B" opacity="0.22" />
          <circle cx="32" cy="38.8" r="7.2" fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <path d="M32 42 C29 39.8 28.8 36.8 30.4 36.2 C31.2 35.9 31.8 36.6 32 37.1 C32.2 36.6 32.8 35.9 33.6 36.2 C35.2 36.8 35 39.8 32 42 Z" fill="#FFFFFF" opacity="0.94" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 7. BELL (Notifikasi — Bell Swings & Mini Notification Stars Emerge on Hover) ==================== */
  bell: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.8} rx={17} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={20} cy={22} r={4.6} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={22} r={4.6} />
      </g>

      <g className="orias-ch orias-ch-origin-top orias-ch-needle">
        <g
          key={animKey}
          className={active ? 'orias-ico-bell-swing' : undefined}
          style={active ? { transformOrigin: '32px 11px' } : undefined}
        >
          {/* Plump Golden Clapper Ball */}
          <g className={active ? 'orias-ico-bell-clapper' : undefined}>
            <circle cx="32" cy="51.2" r="5.6" fill={`url(#${uid}-gold-base)`} transform="translate(0 1)" />
            <circle cx="32" cy="50.4" r="5.6" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
            <circle cx="30.4" cy="49" r="1.5" fill="#FFFFFF" opacity="0.88" />
          </g>

          {/* Top Crown Ring */}
          <circle cx="32" cy="11.4" r="4.4" fill={`url(#${uid}-gold-base)`} transform="translate(0 1)" />
          <circle cx="32" cy="10.4" r="4.4" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />

          {/* Sculpted 3D Amethyst Bell Dome */}
          <path
            d="M32 15.6 C21.2 15.6 15.2 23.4 15.2 34.4 C15.2 40.8 11.4 44.2 11.4 47 C11.4 49.8 13.8 51.2 16.8 51.2 H47.2 C50.2 51.2 52.6 49.8 52.6 47 C52.6 44.2 48.8 40.8 48.8 34.4 C48.8 23.4 42.8 15.6 32 15.6 Z"
            fill={`url(#${uid}-amethyst-base)`}
          />
          <path
            d="M32 13.4 C21.2 13.4 15.2 21.2 15.2 32.2 C15.2 38.6 11.4 42 11.4 44.8 C11.4 47.6 13.8 49 16.8 49 H47.2 C50.2 49 52.6 47.6 52.6 44.8 C52.6 42 48.8 38.6 48.8 32.2 C48.8 21.2 42.8 13.4 32 13.4 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.45"
          />
          {/* Glossy Curved Highlight & Rim Trim */}
          <path d="M20.4 33.4 C20.4 25 23.8 20.2 28.4 18.6" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.72" />
          <rect x="15.8" y="42.4" width="32.4" height="3.2" rx="1.6" fill={`url(#${uid}-gold)`} opacity="0.78" />
        </g>
      </g>

      {/* Floating Coral Notification Alert Orb */}
      <g className="orias-ch orias-ch-pop">
        <g key={`dot-${animKey}`} className={active ? 'orias-ico-pop-badge' : undefined}>
          <circle cx="48.8" cy="18.2" r="6.4" fill={`url(#${uid}-coral-base)`} transform="translate(0 1.2)" />
          <circle cx="48.8" cy="17.2" r="6.4" fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <circle cx="46.8" cy="15.2" r="1.9" fill="#FFFFFF" opacity="0.92" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 8. PHONE (Telepon — Handset Lifts & Signal Waves Pulse on Hover) ==================== */
  phone: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.6} rx={19} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={19} r={4.6} />
      </g>

      {/* Tactile 3D Gold & Ice Signal Waves */}
      <g className="orias-ch orias-ch-launch-ne">
        <g key={`wv-${animKey}`} className={active ? 'orias-ico-wave-pulse' : undefined}>
          <path d="M36.5 13.6 A15.2 15.2 0 0 1 51.6 28.8" fill="none" stroke={`url(#${uid}-ice)`} strokeWidth="4.2" strokeLinecap="round" />
          <path d="M36.5 21.6 A7.8 7.8 0 0 1 44.3 29.4" fill="none" stroke={`url(#${uid}-gold)`} strokeWidth="4.2" strokeLinecap="round" />
        </g>
      </g>

      {/* Sculpted Amethyst Handset */}
      <g className="orias-ch orias-ch-lift">
        <g key={`ph-${animKey}`} className={active ? 'orias-ico-tilt-rock' : undefined}>
          <path
            d="M17.4 15.4 C20 13 24 14 25.6 17.1 L28.4 22.4 C29.6 24.8 29 27.6 27 29.4 L25 31.2 C27.3 35.2 30.8 38.7 34.8 41 L36.6 39 C38.4 37 41.2 36.4 43.6 37.6 L48.9 40.4 C52 42 53 46 50.7 48.6 L47.8 51.8 C44.4 55.4 38.4 56.2 33.2 53.6 C22.7 48.4 17.6 43.3 12.4 32.8 C9.8 27.6 10.6 21.6 14.2 18.2 Z"
            fill={`url(#${uid}-amethyst-base)`}
          />
          <path
            d="M17.4 13.2 C20 10.8 24 11.8 25.6 14.9 L28.4 20.2 C29.6 22.6 29 25.4 27 27.2 L25 29 C27.3 33 30.8 36.5 34.8 38.8 L36.6 36.8 C38.4 34.8 41.2 34.2 43.6 35.4 L48.9 38.2 C52 39.8 53 43.8 50.7 46.4 L47.8 49.6 C44.4 53.2 38.4 54 33.2 51.4 C22.7 46.2 17.6 41.1 12.4 30.6 C9.8 25.4 10.6 19.4 14.2 16 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.45"
          />
          <path d="M16.4 23.6 C18 30.6 23.2 37.6 30.2 42.6" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.68" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 9. AT-SIGN (Sebutan — Swirl Tilts & Golden Core Pops on Hover) ==================== */
  'at-sign': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.8} rx={19} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={20} r={4.8} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <circle cx="20" cy="20" r="3.2" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
      </g>

      <g key={animKey} className={active ? 'orias-ico-spin-snap' : undefined}>
        {/* Chunky Sculpted Amethyst @ Ribbon */}
        <g className="orias-ch orias-ch-needle">
          <path
            d="M42.8 49.6 C38.6 52.6 33.4 53.8 28 53.1 C16.6 51.6 8.8 41.2 10.3 29.8 C11.8 18.4 22.2 10.6 33.6 12.1 C45 13.6 53.2 22.8 52.5 34.2 C52.1 40.4 47.9 44.4 43.5 44 C39.6 43.6 38.5 40.4 39.6 36 L42.4 24"
            fill="none"
            stroke={`url(#${uid}-amethyst-base)`}
            strokeWidth="9.4"
            strokeLinecap="round"
            transform="translate(0 2.2)"
          />
          <path
            d="M42.8 48.2 C38.6 51.2 33.4 52.4 28 51.7 C16.6 50.2 8.8 39.8 10.3 28.4 C11.8 17 22.2 9.2 33.6 10.7 C45 12.2 53.2 21.4 52.5 32.8 C52.1 39 47.9 43 43.5 42.6 C39.6 42.2 38.5 39 39.6 34.6 L42.4 22.6"
            fill="none"
            stroke={`url(#${uid}-amethyst)`}
            strokeWidth="9.4"
            strokeLinecap="round"
          />
          <path
            d="M15.4 21.8 A18.2 18.2 0 0 1 32.8 11.4"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.7"
          />
        </g>

        {/* Plump Golden Center Core Orb */}
        <g className="orias-ch orias-ch-pop">
          <circle cx="31.4" cy="33.4" r="9.6" fill={`url(#${uid}-gold-base)`} />
          <circle cx="31.4" cy="31.6" r="9.6" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.35" />
          <path d="M26.2 27.6 A6.4 6.4 0 0 1 32.4 24.6" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.88" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 10. MEGAPHONE (Pengumuman — Horn Lifts & Sound Bursts Shoot Right on Hover) ==================== */
  megaphone: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={30} cy={57.6} rx={19} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={18} r={4.6} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-r">
        <circle cx="44" cy="30" r="3" fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
      </g>

      <g key={animKey} className={active ? 'orias-ico-tilt-rock' : undefined}>
        <g className="orias-ch orias-ch-lift">
          {/* Golden Ergonomic Handle */}
          <path d="M18.2 37.8 L22.6 51.2 C23.3 53.2 25.6 54.2 27.6 53.5 C29.6 52.8 30.6 50.6 29.9 48.6 L25.8 36.8 Z" fill={`url(#${uid}-gold-base)`} transform="translate(0 1.4)" />
          <path d="M18.2 36.8 L22.6 50.2 C23.3 52.2 25.6 53.2 27.6 52.5 C29.6 51.8 30.6 49.6 29.9 47.6 L25.8 35.8 Z" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />

          {/* Sculpted Amethyst Megaphone Cone */}
          <path d="M12 31.2 C12 26.6 15.6 24 20.2 24 L42.4 14.8 C44.8 13.8 47.2 15.6 47.2 18.2 V44.2 C47.2 46.8 44.8 48.6 42.4 47.6 L20.2 38.4 C15.6 38.4 12 35.8 12 31.2 Z" fill={`url(#${uid}-amethyst-base)`} />
          <path d="M12 29 C12 24.4 15.6 21.8 20.2 21.8 L42.4 12.6 C44.8 11.6 47.2 13.4 47.2 16 V42 C47.2 44.6 44.8 46.4 42.4 45.4 L20.2 36.2 C15.6 36.2 12 33.6 12 29 Z" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
          <path d="M21.8 24.2 L37.6 17.8" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.72" />

          {/* Cream Acoustic Front Rim & Coral Rear Cap */}
          <rect x="42" y="11.6" width="6.8" height="34.8" rx="3.4" fill={`url(#${uid}-cream-base)`} transform="translate(0 1.4)" />
          <rect x="42" y="10.8" width="6.8" height="34.8" rx="3.4" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
          <rect x="8.6" y="22.8" width="9.2" height="13.4" rx="4.6" fill={`url(#${uid}-coral-base)`} transform="translate(0 1.2)" />
          <rect x="8.6" y="22" width="9.2" height="13.4" rx="4.6" fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.2" />
        </g>

        {/* Tactile Golden Sound Burst Pills */}
        <g className="orias-ch orias-ch-nudge-right">
          <g className={active ? 'orias-ico-wave-pulse' : undefined}>
            <path d="M53.2 22.8 L57.4 19.6 M53.8 29 H58.8 M53.2 35.2 L57.4 38.4" stroke={`url(#${uid}-gold)`} strokeWidth="3.6" strokeLinecap="round" />
          </g>
        </g>
      </g>
    </g>
  ),

  /* ==================== 11. HEART (Favorit — Heart Swells & Mini Coral/Gold Hearts Pop Out on Hover) ==================== */
  heart: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.6} rx={18} ry={3.8} />

      {/* Mini Coral & Gold Hearts Popping Out on Idle-Hover */}
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <MiniClayHeart uid={uid} grad="coral" cx={41} cy={22} scale={0.78} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <MiniClayHeart uid={uid} grad="gold" cx={23} cy={23} scale={0.68} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-up">
        <ClaySpark uid={uid} cx={32} cy={17} r={4.4} />
      </g>

      <g key={animKey} className={active ? 'orias-ico-heart-beat' : undefined}>
        <g className="orias-ch orias-ch-pop">
          {/* 3D Extruded Amethyst Sculpted Heart */}
          <path
            d="M32 55.2 C32 55.2 9.5 41.2 9.5 25.6 C9.5 17 16 11.4 23.2 11.4 C27.8 11.4 30.8 14 32 17 C33.2 14 36.2 11.4 40.8 11.4 C48 11.4 54.5 17 54.5 25.6 C54.5 41.2 32 55.2 32 55.2 Z"
            fill={`url(#${uid}-amethyst-base)`}
          />
          <path
            d="M32 52.8 C32 52.8 9.5 38.8 9.5 23.2 C9.5 14.6 16 9 23.2 9 C27.8 9 30.8 11.6 32 14.6 C33.2 11.6 36.2 9 40.8 9 C48 9 54.5 14.6 54.5 23.2 C54.5 38.8 32 52.8 32 52.8 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.5"
          />
          {/* Inner Warm Coral Heart Glow Core */}
          <path
            d="M32 42.4 C32 42.4 20.6 35.2 20.6 27.4 C20.6 23.2 23.8 20.4 27.4 20.4 C29.8 20.4 31.4 21.8 32 23.2 C32.6 21.8 34.2 20.4 36.6 20.4 C40.2 20.4 43.4 23.2 43.4 27.4 C43.4 35.2 32 42.4 32 42.4 Z"
            fill={`url(#${uid}-coral)`}
            opacity="0.72"
            stroke={`url(#${uid}-rim)`}
            strokeWidth="0.9"
          />
          {/* Juicy Curved Specular Pill Highlight */}
          <path d="M15.4 23.2 C15.4 17.8 18.8 14.6 23.6 14.2" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" opacity="0.86" />
          <circle cx="16.4" cy="29" r="1.8" fill="#FFFFFF" opacity="0.78" />
        </g>
      </g>

      {active && <ClaySpark key={`sp-${animKey}`} uid={uid} cx={52} cy={14} r={5.2} className="orias-ico-pop-badge" />}
    </g>
  ),

  /* ==================== 12. THUMBS-UP (Suka — Hand Lifts & Approval Stars Bloom on Hover) ==================== */
  'thumbs-up': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.6} rx={20} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={43} cy={19} r={5} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <circle cx="21" cy="20" r="3.2" fill={`url(#${uid}-mint)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
      </g>

      <g key={animKey} className={active ? 'orias-ico-home-lift' : undefined}>
        <g className="orias-ch orias-ch-lift">
          {/* Plump Amethyst Thumbs-Up Hand */}
          <path
            d="M22.2 30.8 L30.2 14.8 C31.8 11.6 36.2 11.8 37.4 15.2 C38.2 17.6 37.4 22.8 36.4 26.8 H47.4 C51.2 26.8 54 30.2 53.2 34 L50.4 47.4 C49.6 51.2 46.2 53.8 42.2 53.8 H22.2 Z"
            fill={`url(#${uid}-amethyst-base)`}
          />
          <path
            d="M22.2 28.6 L30.2 12.6 C31.8 9.4 36.2 9.6 37.4 13 C38.2 15.4 37.4 20.6 36.4 24.6 H47.4 C51.2 24.6 54 28 53.2 31.8 L50.4 45.2 C49.6 49 46.2 51.6 42.2 51.6 H22.2 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.4"
          />
          <path d="M32 16 L29.2 22.6" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.72" />
          <path d="M44 33 H48.8 M43.4 39.2 H47.8" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.32" />

          {/* Sculpted Citrine Gold Cuff */}
          <rect x="9.6" y="28.4" width="14.2" height="26.4" rx="5.6" fill={`url(#${uid}-gold-base)`} />
          <rect x="9.6" y="26.4" width="14.2" height="26.4" rx="5.6" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
          <circle cx="16.7" cy="46.2" r="2.6" fill={`url(#${uid}-cream)`} />
          <path d="M13.2 30.6 V38.8" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.76" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 13. THUMBS-DOWN (Kurang Suka — Hand Sinks Gently on Hover) ==================== */
  'thumbs-down': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.8} rx={20} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-down">
        <circle cx="30" cy="46" r="3.2" fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
      </g>

      <g key={animKey} className={active ? 'orias-ico-slide-down' : undefined}>
        <g className="orias-ch orias-ch-sink">
          {/* Plump Amethyst Thumbs-Down Hand */}
          <path
            d="M41.8 36.2 L33.8 52.2 C32.2 55.4 27.8 55.2 26.6 51.8 C25.8 49.4 26.6 44.2 27.6 40.2 H16.6 C12.8 40.2 10 36.8 10.8 33 L13.6 19.6 C14.4 15.8 17.8 13.2 21.8 13.2 H41.8 Z"
            fill={`url(#${uid}-amethyst-base)`}
          />
          <path
            d="M41.8 34 L33.8 50 C32.2 53.2 27.8 53 26.6 49.6 C25.8 47.2 26.6 42 27.6 38 H16.6 C12.8 38 10 34.6 10.8 30.8 L13.6 17.4 C14.4 13.6 17.8 11 21.8 11 H41.8 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.4"
          />
          <path d="M18.4 19.6 L26 16.4" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.7" />

          {/* Sculpted Coral Cuff */}
          <rect x="40.2" y="11.8" width="14.2" height="26.4" rx="5.6" fill={`url(#${uid}-coral-base)`} />
          <rect x="40.2" y="9.8" width="14.2" height="26.4" rx="5.6" fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
          <circle cx="47.3" cy="17.2" r="2.6" fill={`url(#${uid}-cream)`} />
          <path d="M43.8 23.6 V31.8" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.72" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 14. SMILE (Reaksi — Face Pops Joyfully & Twin Sparks Bloom on Hover) ==================== */
  smile: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={58} rx={19} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={19} r={5} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <MiniClayHeart uid={uid} grad="coral" cx={20} cy={20} scale={0.58} />
      </g>

      <g key={animKey} className={active ? 'orias-clay-pop' : undefined}>
        <g className="orias-ch orias-ch-pop">
          {/* Sculpted 3D Amethyst Happy Orb */}
          <circle cx="32" cy="34.6" r="21.8" fill={`url(#${uid}-amethyst-base)`} />
          <circle cx="32" cy="32.2" r="21.8" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.5" />
          <path d="M17.2 22.8 A17.6 17.6 0 0 1 33 13.8" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" opacity="0.72" />

          {/* Rosy Coral Clay Blush Cheeks */}
          <ellipse cx="20" cy="35.6" rx="4.2" ry="2.6" fill={`url(#${uid}-coral)`} opacity="0.65" />
          <ellipse cx="44" cy="35.6" rx="4.2" ry="2.6" fill={`url(#${uid}-coral)`} opacity="0.65" />

          {/* Bright Sculpted Cream Happy Eyes */}
          <circle cx="24.4" cy="28.8" r="3.4" fill="#2A106B" opacity="0.22" transform="translate(0 0.8)" />
          <circle cx="24.4" cy="28.2" r="3.3" fill={`url(#${uid}-cream)`} />
          <circle cx="23.4" cy="27" r="1.2" fill="#FFFFFF" opacity="0.95" />

          <circle cx="39.6" cy="28.8" r="3.4" fill="#2A106B" opacity="0.22" transform="translate(0 0.8)" />
          <circle cx="39.6" cy="28.2" r="3.3" fill={`url(#${uid}-cream)`} />
          <circle cx="38.6" cy="27" r="1.2" fill="#FFFFFF" opacity="0.95" />

          {/* Joyful Golden Curved Smile */}
          <path d="M23.2 37.2 Q32 45.4 40.8 37.2" fill="none" stroke="#2A106B" strokeWidth="4.2" strokeLinecap="round" opacity="0.2" transform="translate(0 1)" />
          <path d="M23.2 36.8 Q32 45 40.8 36.8" fill="none" stroke={`url(#${uid}-gold)`} strokeWidth="4" strokeLinecap="round" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 15. GIFT (Hadiah — Lid Lifts & Twin Golden Sparks Bloom Out on Hover) ==================== */
  gift: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.8} rx={20} ry={4} />

      {/* Twin Golden Sparks Blooming Out from Inside Box on Idle-Hover */}
      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={23} cy={22} r={4.8} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={41} cy={22} r={5.2} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-up">
        <circle cx="32" cy="18" r="3.2" fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
      </g>

      {/* Lower Amethyst Gift Box Base */}
      <g key={`box-${animKey}`} className={active ? 'orias-clay-pop' : undefined}>
        <rect x="12.6" y="30.8" width="38.8" height="25.2" rx="7.6" fill={`url(#${uid}-amethyst-base)`} />
        <rect x="12.6" y="28.6" width="38.8" height="25.2" rx="7.6" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
        {/* Soft Cast Shadow Under Lid */}
        <rect x="12.6" y="28.6" width="38.8" height="5.4" rx="2" fill="#2A106B" opacity="0.22" />
        {/* Vertical Citrine Gold Ribbon */}
        <rect x="27.2" y="28.6" width="9.6" height="25.2" rx="2.2" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
        <path d="M16.4 36.8 V46.8" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.58" />
      </g>

      {/* Lifting Gift Lid + Puffy Golden Ribbon Bow */}
      <g className="orias-ch orias-ch-folder-files">
        <g key={`lid-${animKey}`} className={active ? 'orias-ico-home-lift' : undefined}>
          {/* Puffy Golden Bow Loops */}
          <path
            d="M32 20.6 C25.2 9.4 13.8 9.2 15.2 16.4 C16.2 20.6 24.4 20.8 32 20.6 Z"
            fill={`url(#${uid}-gold-base)`}
            transform="translate(0 1.4)"
          />
          <path
            d="M32 19.6 C25.2 8.4 13.8 8.2 15.2 15.4 C16.2 19.6 24.4 19.8 32 19.6 Z"
            fill={`url(#${uid}-gold)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.2"
          />
          <path
            d="M32 20.6 C38.8 9.4 50.2 9.2 48.8 16.4 C47.8 20.6 39.6 20.8 32 20.6 Z"
            fill={`url(#${uid}-gold-base)`}
            transform="translate(0 1.4)"
          />
          <path
            d="M32 19.6 C38.8 8.4 50.2 8.2 48.8 15.4 C47.8 19.6 39.6 19.8 32 19.6 Z"
            fill={`url(#${uid}-gold)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.2"
          />

          {/* Sculpted Amethyst Lid Cap */}
          <rect x="9" y="21.4" width="46" height="10.4" rx="5" fill={`url(#${uid}-amethyst-base)`} />
          <rect x="9" y="19.6" width="46" height="10.4" rx="5" fill={`url(#${uid}-amethyst)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.35" />
          <rect x="27.2" y="19.6" width="9.6" height="10.4" rx="2.4" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
          <path d="M13.6 22.8 H23.6" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.72" />

          {/* Bow Center Knot Pearl */}
          <circle cx="32" cy="19.4" r="4.2" fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.1" />
          <circle cx="30.8" cy="18.2" r="1.3" fill="#FFFFFF" opacity="0.92" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 16. REPLY (Balas — Curved Arrow Glides Left & Echo Trails on Hover) ==================== */
  reply: ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={33} cy={55.6} rx={19} ry={3.6} />

      {/* Frosted Echo Trail Behind Arrow */}
      <g className="orias-ch orias-ch-sat orias-ch-sat-echo-l">
        <path
          d="M27.6 14.8 L11.4 28.4 L27.6 42 V34.4 C38.2 34.4 45.4 38.4 50.4 46.8 C52.2 49.4 54.8 47.8 54.4 44 C52.6 29.8 43 22 27.6 22 Z"
          fill={`url(#${uid}-lavender)`}
          opacity="0.72"
        />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={43} cy={19} r={4.6} />
      </g>

      <g key={animKey} className={active ? 'orias-ico-slide-left' : undefined}>
        <g className="orias-ch orias-ch-nudge-left">
          <path
            d="M27.6 16.6 C27.6 14.6 25.2 13.6 23.6 14.8 L10.2 26.8 C8.8 28 8.8 30.2 10.2 31.4 L23.6 43.4 C25.2 44.6 27.6 43.6 27.6 41.6 V36.4 C38.2 36.4 45.4 40.4 50.2 48.6 C51.8 51.2 55 49.8 54.6 45.8 C52.8 31.4 43 23.6 27.6 23.6 Z"
            fill={`url(#${uid}-amethyst-base)`}
          />
          <path
            d="M27.6 14.4 C27.6 12.4 25.2 11.4 23.6 12.6 L10.2 24.6 C8.8 25.8 8.8 28 10.2 29.2 L23.6 41.2 C25.2 42.4 27.6 41.4 27.6 39.4 V34.2 C38.2 34.2 45.4 38.2 50.2 46.4 C51.8 49 55 47.6 54.6 43.6 C52.8 29.2 43 21.4 27.6 21.4 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.45"
          />
          <path d="M16.4 25.6 L24.2 18.8 M30.4 25 C39.2 25.2 45.8 28.8 49.4 35.4" fill="none" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.72" />
        </g>
      </g>
    </g>
  ),

  /* ==================== 17. BADGE-USER (Avatar Badge — Golden Crest Pops & Portrait Lifts on Hover) ==================== */
  'badge-user': ({ uid, active, animKey }) => (
    <g>
      <defs>
        <clipPath id={`${uid}-badge-clip`}>
          <circle cx="30" cy="33.4" r="15.8" />
        </clipPath>
      </defs>

      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={30} cy={57.8} rx={19} ry={3.8} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={19} cy={20} r={4.4} />
      </g>

      <g key={animKey} className={active ? 'orias-clay-pop' : undefined}>
        <g className="orias-ch orias-ch-lift">
          {/* Outer Sculpted Citrine Gold Portrait Ring */}
          <circle cx="30" cy="35.6" r="20.8" fill={`url(#${uid}-gold-base)`} />
          <circle cx="30" cy="33.4" r="20.8" fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.45" />
          <path d="M15.4 23.6 A17.6 17.6 0 0 1 31.2 15.6" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.78" />

          {/* Recessed Amethyst Portrait Medallion */}
          <circle cx="30" cy="34" r="16.2" fill="#2A106B" opacity="0.22" />
          <circle cx="30" cy="33.4" r="15.8" fill={`url(#${uid}-amethyst)`} />

          {/* Sculpted Mini Avatar Clipped Inside Medallion */}
          <g clipPath={`url(#${uid}-badge-clip)`}>
            <path d="M17.2 48.2 C19.4 40.4 24 37.2 30 37.2 C36 37.2 40.6 40.4 42.8 48.2 V52 H17.2 Z" fill={`url(#${uid}-ice)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
            <circle cx="30" cy="28.6" r="6.8" fill={`url(#${uid}-cream-base)`} transform="translate(0 1)" />
            <circle cx="30" cy="27.6" r="6.8" fill={`url(#${uid}-cream)`} stroke={`url(#${uid}-rim)`} strokeWidth="1" />
            <path d="M18 27 A13.2 13.2 0 0 1 40.4 22.8 C34.8 26.8 25.2 28.4 18 27 Z" fill={`url(#${uid}-dome)`} opacity="0.58" />
          </g>
        </g>

        {/* Popping Coral + Gold Crest Star Badge */}
        <g className="orias-ch orias-ch-launch-ne">
          <g className={active ? 'orias-ico-pop-badge' : undefined}>
            <circle cx="48.2" cy="18.8" r="9.8" fill={`url(#${uid}-coral-base)`} />
            <circle cx="48.2" cy="17.2" r="9.8" fill={`url(#${uid}-coral)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.3" />
            <ClaySpark uid={uid} cx={48.2} cy={17.2} r={6} />
          </g>
        </g>
      </g>
    </g>
  ),

  /* ==================== 18. PERSONA-MASKS (Tipologi — Dual Masks Fan Apart & Sparks Bloom on Hover) ==================== */
  'persona-masks': ({ uid, active, animKey }) => (
    <g>
      <ClayActiveAura uid={uid} active={active} />
      <ClayShadow uid={uid} cx={32} cy={57.8} rx={21} ry={4} />

      <g className="orias-ch orias-ch-sat orias-ch-sat-tr">
        <ClaySpark uid={uid} cx={44} cy={18} r={4.6} />
      </g>
      <g className="orias-ch orias-ch-sat orias-ch-sat-tl">
        <ClaySpark uid={uid} cx={20} cy={19} r={4.2} />
      </g>

      {/* Back-Right Radiant Citrine Gold Contemplative Mask */}
      <g className="orias-ch orias-ch-fan-right">
        <g key={`mr-${animKey}`} className={active ? 'orias-ico-slide-right' : undefined}>
          <path
            d="M27.4 24.4 C33.8 20.6 47.2 20.6 53.8 24.8 C55.2 36.2 50.6 49.4 40.6 52.6 C31.4 49.4 26.4 37.2 27.4 24.4 Z"
            fill={`url(#${uid}-gold-base)`}
            transform="translate(0 2)"
          />
          <path
            d="M27.4 22.8 C33.8 19 47.2 19 53.8 23.2 C55.2 34.6 50.6 47.8 40.6 51 C31.4 47.8 26.4 35.6 27.4 22.8 Z"
            fill={`url(#${uid}-gold)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.4"
          />
          {/* Serene Closed Eyes & Gentle Curve */}
          <path d="M34.4 32.2 Q37.2 29.8 40 32.2 M42.8 32.2 Q45.6 29.8 48.4 32.2" fill="none" stroke={`url(#${uid}-amethyst)`} strokeWidth="2.4" strokeLinecap="round" opacity="0.82" />
          <path d="M36.8 41.2 Q41.2 38.8 45.6 41.2" fill="none" stroke={`url(#${uid}-amethyst)`} strokeWidth="2.4" strokeLinecap="round" opacity="0.72" />
        </g>
      </g>

      {/* Front-Left Signature Amethyst Joyful Mask */}
      <g className="orias-ch orias-ch-fan-left">
        <g key={`ml-${animKey}`} className={active ? 'orias-ico-slide-left' : undefined}>
          <path
            d="M10.4 17.8 C17 13.6 30.6 13.6 37 17.8 C38.4 29.6 33.6 42.8 23.7 46 C13.8 42.8 9 29.6 10.4 17.8 Z"
            fill={`url(#${uid}-amethyst-base)`}
            transform="translate(0 2.2)"
          />
          <path
            d="M10.4 16 C17 11.8 30.6 11.8 37 16 C38.4 27.8 33.6 41 23.7 44.2 C13.8 41 9 27.8 10.4 16 Z"
            fill={`url(#${uid}-amethyst)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.45"
          />
          <path d="M15.4 19.6 Q19.6 17 24.8 17" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.72" />
          {/* Happy Cream Eyes & Joyful Golden Smile */}
          <path d="M16.2 26.6 Q18.8 23.8 21.4 26.6 M26 26.6 Q28.6 23.8 31.2 26.6" fill="none" stroke={`url(#${uid}-cream)`} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M18 33.4 Q23.7 39.2 29.4 33.4" fill="none" stroke={`url(#${uid}-gold)`} strokeWidth="3.2" strokeLinecap="round" />
        </g>
      </g>
    </g>
  ),
};
