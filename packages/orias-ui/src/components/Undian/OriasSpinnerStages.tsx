import { ArcaneGachaponStage } from './ArcaneGachapon';
import { CrystalVortexDrawStage } from './CrystalVortexDraw';
import { CrystalWheelStage } from './CrystalWheel';
import { LuckyReelStage } from './LuckyReel';
import { MysticCardDrawStage } from './MysticCardDraw';
import { OracleCoinCubeStage } from './OracleCoinCube';
import type { OriasSpinnerStageProps } from './shared';

export type { OriasSpinnerStageProps } from './shared';

/**
 * OriasSpinnerStage — Dispatcher for All 6 Hyper-Animated Orias Spinner Styles
 */
export function OriasSpinnerStage(props: OriasSpinnerStageProps) {
  const { variant, className = '', testId = `orias-spinner-stage-${variant}` } = props;
  return (
    <div
      data-testid={testId}
      data-spinner-style={variant}
      data-spinning={props.spinning ? 'true' : 'false'}
      className={`relative w-full flex items-center justify-center ${className}`}
    >
      {variant === 'crystal-wheel' && <CrystalWheelStage {...props} />}
      {variant === 'arcane-gachapon' && <ArcaneGachaponStage {...props} />}
      {variant === 'mystic-card-draw' && <MysticCardDrawStage {...props} />}
      {variant === 'lucky-reel' && <LuckyReelStage {...props} />}
      {variant === 'crystal-vortex-draw' && <CrystalVortexDrawStage {...props} />}
      {variant === 'oracle-coin-cube' && <OracleCoinCubeStage {...props} />}
    </div>
  );
}
