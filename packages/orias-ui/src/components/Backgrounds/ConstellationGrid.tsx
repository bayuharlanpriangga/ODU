import type { BackgroundLayerProps } from './shared';

const NODES = [
  { x: 144, y: 96, c: '#5227CC' },
  { x: 288, y: 144, c: '#49A6F2' },
  { x: 432, y: 96, c: '#FFD426' },
  { x: 672, y: 144, c: '#7C5AF0' },
  { x: 816, y: 96, c: '#FFD426' },
  { x: 864, y: 240, c: '#49A6F2' },
  { x: 192, y: 384, c: '#FFD426' },
  { x: 336, y: 432, c: '#49A6F2' },
  { x: 672, y: 384, c: '#7C5AF0' },
  { x: 816, y: 432, c: '#FFD426' },
] as const;

export function ConstellationGridBg({ isTwilight, animated }: BackgroundLayerProps) {
  return (
    <>
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: isTwilight
            ? 'linear-gradient(to right, rgba(147,210,255,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(147,210,255,0.14) 1px, transparent 1px)'
            : 'linear-gradient(to right, rgba(82,39,204,0.11) 1px, transparent 1px), linear-gradient(to bottom, rgba(73,166,242,0.13) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 88% 85% at 50% 48%, black 42%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 88% 85% at 50% 48%, black 42%, transparent 100%)',
        }}
      />
      <svg viewBox="0 0 1000 560" className="absolute inset-0 w-full h-full">
        <g stroke={isTwilight ? '#93D2FF' : '#7C5AF0'} strokeWidth="1.2" strokeDasharray="4 6" opacity="0.45">
          <line x1="144" y1="96" x2="288" y2="144" />
          <line x1="288" y1="144" x2="432" y2="96" />
          <line x1="672" y1="144" x2="816" y2="96" />
          <line x1="816" y1="96" x2="864" y2="240" />
          <line x1="192" y1="384" x2="336" y2="432" />
          <line x1="672" y1="384" x2="816" y2="432" />
        </g>
        {NODES.map((node, i) => (
          <g key={i} className={animated ? 'orias-colon-pulse' : ''} style={{ animationDelay: `${i * 240}ms` }}>
            <circle cx={node.x} cy={node.y} r="7" fill={node.c} opacity="0.22" />
            <path
              d={`M ${node.x} ${node.y - 6} L ${node.x + 1.8} ${node.y - 1.8} L ${node.x + 6} ${node.y} L ${node.x + 1.8} ${node.y + 1.8} L ${node.x} ${node.y + 6} L ${node.x - 1.8} ${node.y + 1.8} L ${node.x - 6} ${node.y} L ${node.x - 1.8} ${node.y - 1.8} Z`}
              fill={node.c}
            />
          </g>
        ))}
      </svg>
    </>
  );
}
