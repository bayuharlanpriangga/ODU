import type { OriasTimerStatus } from '../../lib/utils/Timer/timer';

/**
 * 2. FLIP CLOCK 3D (Split-Flap Crystal Mechanical Cards)
 * Authentic 3D perspective split-flap digit tiles that fold whenever each digit updates!
 */
export function FlipClockFace({
  digits,
  status,
  scale,
}: {
  digits: [string, string, string, string];
  status: OriasTimerStatus;
  scale: number;
}) {
  const running = status === 'running';
  const tileW = Math.round(64 * scale);
  const tileH = Math.round(88 * scale);
  const fontSize = Math.round(46 * scale);

  const renderTile = (digit: string, slotKey: string, tone: 'amethyst' | 'ice') => {
    const borderHex = tone === 'amethyst' ? '#7C5AF0' : '#49A6F2';
    const topBg =
      tone === 'amethyst'
        ? 'linear-gradient(180deg, #271952 0%, #1F1442 100%)'
        : 'linear-gradient(180deg, #163661 0%, #112A4D 100%)';
    const botBg =
      tone === 'amethyst'
        ? 'linear-gradient(180deg, #1B123A 0%, #2C1C5C 100%)'
        : 'linear-gradient(180deg, #0E2340 0%, #1A3F70 100%)';

    return (
      <div
        key={slotKey}
        className="relative select-none"
        style={{ width: tileW, height: tileH, perspective: '420px' }}
      >
        <div
          key={`${slotKey}-${digit}`}
          className="orias-flip-flap relative w-full h-full rounded-[16px] overflow-hidden shadow-[0_7px_0_rgba(26,20,41,0.2),0_16px_28px_-12px_rgba(82,39,204,0.42)]"
          style={{ border: `2px solid ${borderHex}` }}
        >
          {/* Upper Half */}
          <div
            className="absolute inset-x-0 top-0 h-1/2 border-b border-black/45"
            style={{ background: topBg }}
          />
          {/* Lower Half */}
          <div
            className="absolute inset-x-0 bottom-0 h-1/2"
            style={{ background: botBg }}
          />
          {/* Crisp Centered Digit */}
          <span
            className="relative z-10 w-full h-full flex items-center justify-center font-mono font-extrabold text-white tabular-nums leading-none drop-shadow-[0_2px_8px_rgba(147,210,255,0.35)]"
            style={{ fontSize }}
          >
            {digit}
          </span>
          {/* Center Split Hinge Line & Side Pins */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-[2px] bg-[#0B0718]/75 z-20"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1 top-1/2 -translate-y-1/2 w-1.5 h-3 rounded-full bg-[#FFD426] z-30"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 w-1.5 h-3 rounded-full bg-[#FFD426] z-30"
          />
        </div>
      </div>
    );
  };

  return (
    <div className="flex items-center justify-center gap-2 sm:gap-3 py-4">
      <div className="flex items-center gap-1.5 sm:gap-2">
        {renderTile(digits[0], 'd0', 'amethyst')}
        {renderTile(digits[1], 'd1', 'amethyst')}
      </div>

      {/* Pulsing Citrine Star Colon */}
      <div
        aria-hidden="true"
        className={`flex flex-col items-center gap-3 px-0.5 ${
          running ? 'orias-colon-pulse' : ''
        }`}
      >
        <span className="text-[#FFD426] text-base leading-none drop-shadow-[0_0_8px_rgba(255,212,38,0.85)]">✦</span>
        <span className="text-[#49A6F2] text-base leading-none drop-shadow-[0_0_8px_rgba(73,166,242,0.85)]">✦</span>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2">
        {renderTile(digits[2], 'd2', 'ice')}
        {renderTile(digits[3], 'd3', 'ice')}
      </div>
    </div>
  );
}
