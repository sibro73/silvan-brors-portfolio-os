import type { GlyphProps } from '../../AppIcon';

export function Glyph({ size = 26 }: GlyphProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 19l6-9 3 4 3-5 6 10z" />
      <path d="M4 22l16-4" />
    </svg>
  );
}
