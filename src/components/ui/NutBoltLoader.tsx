import { useId } from 'react';
import { cx } from '../../lib/utils';

type Variant = 'route' | 'viewer' | 'inline';

const HEAD_HEX = 'M29.44 17 L0 34 L-29.44 17 L-29.44 -17 L0 -34 L29.44 -17 Z';
const HEAD_CHAMFER = 'M23.55 13.6 L0 27.2 L-23.55 13.6 L-23.55 -13.6 L0 -27.2 L23.55 -13.6 Z';
const NUT_HEX = 'M28.58 16.5 L0 33 L-28.58 16.5 L-28.58 -16.5 L0 -33 L28.58 -16.5 Z';
// Outer hexagon + inner bore as one evenodd path: the shaft and its thread stay
// visible through the hole while the nut turns over them.
const NUT_WITH_BORE = `${NUT_HEX} M19 0 A19 19 0 1 0 -19 0 A19 19 0 1 0 19 0 Z`;

/** Crest lines across the threaded length, one groove per turn of the nut. */
const THREADS = Array.from({ length: 9 }, (_, i) => {
  const x = 250 + i * 22;
  return `M${x} 103 L${x + 12} 137`;
}).join(' ');

const SIZES: Record<Variant, number> = { route: 320, inline: 232, viewer: 168 };

/**
 * Nut-and-bolt loader.
 *
 * A washer rides the shaft and seats against the head; the nut then screws on,
 * rotating as it travels, and settles with a torque overshoot. Same fastener
 * language as the hero and the scroll journey — no generic spinner.
 *
 * The overlay in index.html is the cold-load twin of this component; this one
 * covers route chunks and 3D-viewer placeholders, and loops.
 */
export function NutBoltLoader({
  variant = 'route',
  label,
  className,
}: {
  variant?: Variant;
  label?: string;
  className?: string;
}) {
  const size = SIZES[variant];
  // Gradients are referenced by url(#id); several loaders can be mounted at
  // once, so the ids must be unique per instance.
  const uid = `nb${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const gid = (name: string) => `${uid}-${name}`;
  return (
    <div
      className={cx('nb-loader', `nb-${variant}`, className)}
      role="status"
      aria-live="polite"
      aria-label={label ?? 'Loading'}
    >
      <svg
        className="nb-art"
        viewBox="0 34 560 172"
        width={size}
        height={Math.round((size * 172) / 560)}
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id={gid('steel')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f4f7f9" />
            <stop offset=".26" stopColor="#cfd6dc" />
            <stop offset=".52" stopColor="#98a1a9" />
            <stop offset=".76" stopColor="#c6cdd3" />
            <stop offset="1" stopColor="#7c848c" />
          </linearGradient>
          <linearGradient id={gid('head')} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#8d959d" />
            <stop offset=".34" stopColor="#e6ebef" />
            <stop offset=".62" stopColor="#b4bcc4" />
            <stop offset="1" stopColor="#717981" />
          </linearGradient>
          <linearGradient id={gid('nut')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f0f4f7" />
            <stop offset=".3" stopColor="#c7ced5" />
            <stop offset=".58" stopColor="#8b939b" />
            <stop offset="1" stopColor="#b7bec5" />
          </linearGradient>
          <radialGradient id={gid('glow')} cx=".5" cy=".5" r=".5">
            <stop offset="0" stopColor="#C9A86A" stopOpacity=".16" />
            <stop offset="1" stopColor="#C9A86A" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="280" cy="120" rx="252" ry="96" fill={`url(#${gid('glow')})`} />

        <g className="nb-rig">
          <path
            d={HEAD_HEX}
            transform="translate(96 120) scale(1.06)"
            fill="none"
            stroke="#3f464d"
            strokeWidth={3}
            opacity={0.5}
          />
          <path
            d={HEAD_HEX}
            transform="translate(96 120)"
            fill={`url(#${gid('head')})`}
            stroke="#5c646c"
            strokeWidth={1.2}
            strokeLinejoin="round"
          />
          <path
            d={HEAD_CHAMFER}
            transform="translate(96 120)"
            fill="none"
            stroke="#ffffff"
            strokeWidth={1.2}
            opacity={0.3}
          />
          <path
            d="M124 103 H438 L452 112 V128 L438 137 H124 Z"
            fill={`url(#${gid('steel')})`}
            stroke="#5c646c"
            strokeWidth={1.2}
            strokeLinejoin="round"
          />
          <line x1="126" y1="105.5" x2="437" y2="105.5" stroke="#ffffff" strokeWidth={1.4} opacity={0.26} />
          <path d={THREADS} fill="none" stroke="#5b636b" strokeWidth={2.4} opacity={0.5} />

          <g transform="translate(131 120)">
            <g className="nb-washer">
              <rect x="-6" y="-38" width="12" height="76" rx="5" fill={`url(#${gid('steel')})`} stroke="#5c646c" strokeWidth={1.2} />
              <rect x="-2.2" y="-33" width="2.6" height="66" rx="1.3" fill="#f4f7f9" opacity={0.5} />
            </g>
          </g>

          <g transform="translate(166 120)">
            <g className="nb-nut">
              <path d={NUT_HEX} fill="none" stroke="#3f464d" strokeWidth={3} opacity={0.5} transform="scale(1.06)" />
              <path
                d={NUT_WITH_BORE}
                fill={`url(#${gid('nut')})`}
                fillRule="evenodd"
                stroke="#5c646c"
                strokeWidth={1.2}
                strokeLinejoin="round"
              />
              <circle cx="0" cy="0" r="23.5" fill="none" stroke="#ffffff" strokeWidth={1.2} opacity={0.28} />
            </g>
          </g>
        </g>

        <circle className="nb-pulse" cx="166" cy="120" r="44" fill="none" stroke="#C9A86A" strokeWidth={1.5} />
      </svg>
      {label ? <p className="nb-label">{label}</p> : null}
    </div>
  );
}
