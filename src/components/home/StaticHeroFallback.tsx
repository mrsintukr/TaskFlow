import { BLOCK_COUNT, PUSH_BLOCK_INDEX, getBlockInfo } from '@/lib/homeScene';

interface StaticHeroFallbackProps {
  /** Animate the top block. Disabled when the user prefers reduced motion. */
  animate: boolean;
}

const BLOCK_X = 60;
const BLOCK_W = 200;
const BLOCK_H = 52;
const PITCH = 58;
const BASE_Y = 270;

/**
 * Flat SVG version of the hero stack. It paints immediately, is the only visual
 * when WebGL is unavailable or motion is reduced, and sits under the 3D canvas
 * until the canvas is ready.
 */
export function StaticHeroFallback({ animate }: StaticHeroFallbackProps) {
  const blocks = Array.from({ length: BLOCK_COUNT }, (_, i) => getBlockInfo('stack', i));

  return (
    <svg
      viewBox="0 -60 320 400"
      role="presentation"
      aria-hidden="true"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid meet"
    >
      <line
        x1="20"
        x2="300"
        y1={BASE_Y + BLOCK_H + 8}
        y2={BASE_Y + BLOCK_H + 8}
        stroke="var(--home-ink)"
        strokeOpacity="0.5"
        strokeWidth="1"
      />
      {blocks.map((block) => {
        const y = BASE_Y - block.index * PITCH;
        const isTop = block.index === PUSH_BLOCK_INDEX;
        const fill = isTop ? 'var(--home-accent)' : 'var(--home-paper)';
        const text = isTop ? 'var(--home-accent-ink)' : 'var(--home-ink)';
        return (
          <g key={block.index} className={isTop && animate ? 'home-push-block' : undefined}>
            <rect
              x={BLOCK_X + 6}
              y={y + 6}
              width={BLOCK_W}
              height={BLOCK_H}
              fill="var(--home-ink)"
              fillOpacity="0.12"
            />
            <rect
              x={BLOCK_X}
              y={y}
              width={BLOCK_W}
              height={BLOCK_H}
              fill={fill}
              stroke="var(--home-ink)"
              strokeWidth="1.5"
            />
            <text
              x={BLOCK_X + 14}
              y={y + 21}
              fill={text}
              fontFamily="var(--font-mono)"
              fontSize="12"
              opacity="0.8"
            >
              {block.address}
            </text>
            {block.tag ? (
              <text
                x={BLOCK_X + 14}
                y={y + 40}
                fill={text}
                fontFamily="var(--font-mono)"
                fontSize="11"
                letterSpacing="1"
              >
                {block.tag.toUpperCase()}
              </text>
            ) : null}
            <text
              x={BLOCK_X + BLOCK_W - 14}
              y={y + 36}
              textAnchor="end"
              fill={text}
              fontFamily="var(--font-mono)"
              fontSize="26"
              fontWeight="600"
            >
              {block.value}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
