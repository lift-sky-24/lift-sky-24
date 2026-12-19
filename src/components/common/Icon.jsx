// All icons in one file.
//  - <Icon name="bolt" />   -> stroke icon from the ICONS list below (add new icons there)
//  - ArrowUpRight, ArrowRight, CheckMark, Chevron -> small glyphs used in buttons and cards

const ICONS = {
  web: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M3 9h18M8 21h8\"/>",
  software: "<path d=\"M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16\"/>",
  app: "<rect x=\"7\" y=\"2\" width=\"10\" height=\"20\" rx=\"2\"/><path d=\"M11 18h2\"/>",
  seo: "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"M21 21l-5-5M8 12l2-2 2 2 3-4\"/>",
  social: "<path d=\"M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z\"/>",
  digital: "<path d=\"M3 11v2a1 1 0 001 1h3l6 4V6L7 10H4a1 1 0 00-1 1zM17 8a5 5 0 010 8\"/>",
  cart: "<path d=\"M6 6h15l-2 9H8zM6 6L5 3H2M9 20a1 1 0 100-2 1 1 0 000 2zM18 20a1 1 0 100-2 1 1 0 000 2z\"/>",
  heart: "<path d=\"M12 21s-8-5-8-11a4.5 4.5 0 018-2.6A4.5 4.5 0 0120 10c0 6-8 11-8 11z\"/>",
  edu: "<path d=\"M2 9l10-5 10 5-10 5zM6 11v5c0 1 3 3 6 3s6-2 6-3v-5\"/>",
  home: "<path d=\"M3 21V9l7-5 7 5v12M17 21V12h4v9M7 21v-6h6v6\"/>",
  factory: "<path d=\"M2 21V9l7 4V9l7 4V4h6v17zM6 17h2M12 17h2M18 17h2\"/>",
  food: "<path d=\"M4 3v7a3 3 0 003 3v8M7 3v6M10 3v7a3 3 0 01-3 3M18 21V3c-3 2-4 5-4 8h4\"/>",
  card: "<rect x=\"2\" y=\"6\" width=\"20\" height=\"13\" rx=\"2\"/><path d=\"M2 10h20M6 15h4\"/>",
  truck: "<path d=\"M1 6h13v11H1zM14 10h5l3 3v4h-8zM6 20a2 2 0 100-4 2 2 0 000 4zM18 20a2 2 0 100-4 2 2 0 000 4z\"/>",
  bolt: "<path d=\"M13 2L4 14h7l-1 8 9-12h-7z\"/>",
  chart: "<path d=\"M3 3v18h18M7 14l4-4 3 3 5-6\"/>",
  users: "<path d=\"M17 21v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2M10 11a4 4 0 100-8 4 4 0 000 8zM21 21v-2a4 4 0 00-3-3.9M16 3.1a4 4 0 010 7.8\"/>",
  mail: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M3 7l9 6 9-6\"/>",
  phone: "<path d=\"M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z\"/>",
  pin: "<path d=\"M12 21s7-6 7-12a7 7 0 10-14 0c0 6 7 12 7 12z\"/><circle cx=\"12\" cy=\"9\" r=\"2.5\"/>",
  search: "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"M21 21l-5-5\"/>",
  copy: "<rect x=\"9\" y=\"9\" width=\"12\" height=\"12\" rx=\"2\"/><path d=\"M5 15V5a2 2 0 012-2h10\"/>",
  bot: "<rect x=\"4\" y=\"8\" width=\"16\" height=\"11\" rx=\"3\"/><path d=\"M12 8V4M9 13h.01M15 13h.01M9.5 16.5h5M2 13h2M20 13h2\"/><circle cx=\"12\" cy=\"3.5\" r=\"1\"/>",
  star: "<path d=\"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z\"/>",
  quote: "<path d=\"M7 7h4v5a4 4 0 01-4 4M15 7h4v5a4 4 0 01-4 4\"/>",
  pen: "<path d=\"M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z\"/>"
};

/** Stroke icon. Decorative by default (aria-hidden). */
export default function Icon({ name, size = 20, strokeWidth = 1.8, className }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
      dangerouslySetInnerHTML={{ __html: ICONS[name] || "" }}
    />
  );
}

export const ArrowUpRight = ({ className }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" focusable="false">
    <path d="M4 12L12 4M5 4h7v7" />
  </svg>
);

export const ArrowRight = ({ className }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" focusable="false">
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);

export const CheckMark = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Chevron = () => (
  <svg className="chev" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" focusable="false">
    <path d="M1 3l4 4 4-4" />
  </svg>
);
