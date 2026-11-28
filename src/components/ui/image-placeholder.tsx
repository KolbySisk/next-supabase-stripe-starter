import { cn } from '@/lib/cn';

export type SceneVariant = 'forest' | 'meadow' | 'mountain' | 'lounge' | 'room' | 'path' | 'water';

const palettes: Record<SceneVariant, [string, string, string, string]> = {
  forest: ['#2F4A3C', '#263D32', '#1E3328', '#172B22'],
  meadow: ['#B9B79A', '#8D9A78', '#5E7560', '#3B5546'],
  mountain: ['#CFCAB9', '#9AA69A', '#5C7366', '#263D32'],
  lounge: ['#E7E1D3', '#DDD6C7', '#C9BFA9', '#B6A17B'],
  room: ['#EFEAE0', '#DDD6C7', '#BFB49C', '#8C7B5A'],
  path: ['#C8C2A8', '#7E8E74', '#4A6153', '#263D32'],
  water: ['#D5D8CF', '#A6B4AA', '#6F8679', '#2F4A3C'],
};

/**
 * 実際の施設写真が存在しないため、抽象的なイメージ表現を表示する。
 * 「イメージ」である旨を必ず明示する（仕様 §05）。写真差し替え時は next/image に置き換える。
 */
export function ImagePlaceholder({
  variant = 'forest',
  label,
  className,
  ratio = 'aspect-[4/3]',
  decorative = false,
}: {
  variant?: SceneVariant;
  label: string;
  className?: string;
  ratio?: string;
  decorative?: boolean;
}) {
  const [c1, c2, c3, c4] = palettes[variant];
  const isInterior = variant === 'lounge' || variant === 'room';
  return (
    <figure className={cn('relative overflow-hidden bg-beige', ratio, className)}>
      <svg
        viewBox='0 0 800 600'
        preserveAspectRatio='xMidYMid slice'
        className='absolute inset-0 h-full w-full'
        role={decorative ? undefined : 'img'}
        aria-hidden={decorative ? true : undefined}
        aria-label={decorative ? undefined : label}
      >
        <rect width='800' height='600' fill={c1} />
        {isInterior ? (
          <>
            <rect x='80' y='60' width='280' height='360' fill={c2} />
            <rect x='100' y='80' width='240' height='320' fill='#F7F5EF' opacity='0.55' />
            <rect x='0' y='440' width='800' height='160' fill={c3} />
            <rect x='420' y='300' width='300' height='150' rx='6' fill={c4} opacity='0.85' />
            <rect x='440' y='270' width='260' height='50' rx='6' fill={c3} />
            <circle cx='600' cy='140' r='46' fill='#F7F5EF' opacity='0.5' />
          </>
        ) : (
          <>
            <circle cx='610' cy='150' r='54' fill='#F7F5EF' opacity='0.35' />
            <path d='M0 330 L140 210 L260 300 L400 160 L560 290 L680 220 L800 300 L800 600 L0 600 Z' fill={c2} />
            <path d='M0 400 Q200 320 400 390 T800 370 L800 600 L0 600 Z' fill={c3} />
            <path d='M0 480 Q240 420 480 470 T800 460 L800 600 L0 600 Z' fill={c4} />
            {(variant === 'forest' || variant === 'path') &&
              [90, 150, 210, 590, 650, 720].map((x, i) => (
                <path key={x} d={`M${x} ${470 - (i % 3) * 18} l22 -90 l22 90 Z`} fill={c4} opacity='0.9' />
              ))}
            {variant === 'water' && <path d='M0 520 Q400 490 800 520 L800 600 L0 600 Z' fill='#F7F5EF' opacity='0.25' />}
          </>
        )}
      </svg>
      {!decorative && (
        <figcaption className='absolute bottom-3 left-3 bg-deep/70 px-3 py-1 text-[11px] tracking-wider text-ivory'>
          {label}
        </figcaption>
      )}
    </figure>
  );
}
