import { assetUrl, cx } from '../../lib/utils';

export type LogoLoaderVariant = 'route' | 'inline' | 'viewer';

const LOCKUP_WIDTH: Record<LogoLoaderVariant, number> = { route: 340, inline: 232, viewer: 168 };

/**
 * Logo-based loader — the single in-app loading experience.
 *
 * Mirrors the cold-load overlay choreography in index.html: the WELTOQ lockup
 * (W mark + wordmark) assembles at its true proportions, then holds with the
 * brass progress shimmer. Replaces the retired nut/bolt loader so route
 * fallbacks, modals and 3D-viewer placeholders all share one logo-driven
 * loading moment instead of three different animations.
 */
export function LogoLoader({
  variant = 'route',
  label,
  className,
}: {
  variant?: LogoLoaderVariant;
  label?: string;
  className?: string;
}) {
  const width = LOCKUP_WIDTH[variant];
  return (
    <div className={cx('logo-loader', `logo-loader--${variant}`, className)} role="status" aria-live="polite" aria-label={label ?? 'Loading'}>
      <div className="logo-loader-lockup" style={{ width, aspectRatio: '2010 / 366' }} aria-hidden="true">
        <img
          className="logo-loader-w"
          src={assetUrl('/brand/weltoq-w.webp')}
          alt=""
          width={256}
          height={176}
          decoding="async"
        />
        <img
          className="logo-loader-word"
          src={assetUrl('/brand/weltoq-word.webp')}
          alt=""
          width={1100}
          height={212}
          decoding="async"
        />
      </div>
      <div className="logo-loader-bar" aria-hidden="true">
        <i />
      </div>
      {label ? <p className="logo-loader-label">{label}</p> : null}
    </div>
  );
}
