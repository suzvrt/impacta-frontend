import { designSystem } from '../../styles/components';

interface BrandNameProps {
  /** Optional class for color/context (e.g. text-white on dark bg, text-navy on light) */
  className?: string;
}

/**
 * Reusable wordmark for the app name "Impacta Brasil".
 * Renders as a two-line logo:
 * - First line: IMPACTA (bold)
 * - Second line: BRASIL (lighter weight, wider tracking)
 *
 * Uses the brand typography token for overall sizing; pass className to
 * control color/context (e.g. white on dark bg, navy on light bg).
 */
export const BrandName = ({ className }: BrandNameProps) => (
  <span
    className={[
      designSystem.brand.name,
      'items-stretch text-center gap-0.5',
      className,
    ]
      .filter(Boolean)
      .join(' ')
      .trim()}
  >
    <span className="block font-extrabold uppercase tracking-[0.08em]">
      IMPACTA
    </span>
    <span className="block font-medium uppercase tracking-[0.16em]">
      BRASIL
    </span>
  </span>
);
