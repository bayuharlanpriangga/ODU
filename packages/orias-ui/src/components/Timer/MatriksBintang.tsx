import { DOT_MATRIX_DIGITS, type OriasTimerStatus } from '../../lib/utils/Timer/timer';

/**
 * 8. MATRIKS BINTANG (Starlight 5x7 Crystal LED Matrix)
 * Retro-futuristic glowing dot-matrix board where active cells shine as Orias crystal stars!
 */
export function MatrixFace({
  digits,
  status,
  scale,
}: {
  digits: [string, string, string, string];
  status: OriasTimerStatus;
  scale: number;
}) {
  const running = status === 'running';
  const dotPx = Math.max(5, Math.round(7.5 * scale));
  const gapPx = Math.max(2, Math.round(3.5 * scale));

  const renderDigitGrid = (digit: string, color: string, glow: string) => {
    const rows = DOT_MATRIX_DIGITS[digit] ?? DOT_MATRIX_DIGITS['0'];
    return (
      <div
        className="grid grid-cols-5"
        style={{ gap: `${gapPx}px` }}
        aria-hidden="true"
      >
        {rows.flatMap((row, rIdx) =>
          row.split('').map((bit, cIdx) => {
            const lit = bit === '1';
            return (
              <span
                key={`${rIdx}-${cIdx}`}
                className="rounded-full transition-all duration-200"
                style={{
                  width: dotPx,
                  height: dotPx,
                  backgroundColor: lit ? color : 'rgba(147, 210, 255, 0.14)',
                  boxShadow: lit ? `0 0 8px ${glow}` : 'none',
                  transform: lit ? 'scale(1)' : 'scale(0.75)',
                }}
              />
            );
          })
        )}
      </div>
    );
  };

  return (
    <div className="py-3">
      <div className="relative rounded-[22px] border-2 border-[#7C5AF0]/55 bg-gradient-to-br from-[#1A1335] via-[#211847] to-[#14294D] px-5 sm:px-7 py-5 sm:py-6 shadow-[0_8px_0_rgba(82,39,204,0.22),0_20px_38px_-16px_rgba(26,20,41,0.5)]">
        {/* Corner Crystal Bolts */}
        <span aria-hidden="true" className="absolute top-2.5 left-3 text-[9px] text-[#93D2FF]/60">✦</span>
        <span aria-hidden="true" className="absolute top-2.5 right-3 text-[9px] text-[#FFD426]/65">✦</span>

        <div className="flex items-center justify-center gap-3 sm:gap-4">
          {renderDigitGrid(digits[0], '#93D2FF', 'rgba(147,210,255,0.85)')}
          {renderDigitGrid(digits[1], '#A78BFA', 'rgba(167,139,250,0.85)')}

          {/* Colon LED Dots */}
          <div
            className={`flex flex-col gap-3 px-0.5 ${
              running ? 'orias-colon-pulse' : ''
            }`}
          >
            <span
              className="rounded-full bg-[#FFD426]"
              style={{
                width: dotPx + 1,
                height: dotPx + 1,
                boxShadow: '0 0 10px rgba(255,212,38,0.95)',
              }}
            />
            <span
              className="rounded-full bg-[#FFD426]"
              style={{
                width: dotPx + 1,
                height: dotPx + 1,
                boxShadow: '0 0 10px rgba(255,212,38,0.95)',
              }}
            />
          </div>

          {renderDigitGrid(digits[2], '#FFD426', 'rgba(255,212,38,0.85)')}
          {renderDigitGrid(digits[3], '#49A6F2', 'rgba(73,166,242,0.85)')}
        </div>
      </div>
    </div>
  );
}
