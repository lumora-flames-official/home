import React from 'react';

/** Props for {@link NavbarDecoration}. */
export interface NavbarDecorationProps {
  type: 'santa-cap' | 'diya-lamp' | 'holi-splash' | 'navratri-garba';
}

/** Santa hat SVG positioned to overlap the wordmark's top-right. */
const SantaCap: React.FC = () => (
  <svg
    className="pointer-events-none absolute -right-1 -top-3.5 h-6 w-6 rotate-[20deg] drop-shadow-sm"
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
  >
    {/* Hat body */}
    <path
      d="M12 52 C12 52 16 24 32 16 C48 24 52 52 52 52 Z"
      fill="#c41e3a"
      stroke="#8b0000"
      strokeWidth="1"
    />
    {/* White fur trim */}
    <ellipse cx="32" cy="52" rx="24" ry="6" fill="white" />
    {/* Pom-pom */}
    <circle cx="34" cy="14" r="5" fill="white" />
  </svg>
);

/**
 * Decorative element rendered near the navbar wordmark during festivals.
 * Returns `null` for unrecognized types (forward compatibility).
 */
export const NavbarDecoration: React.FC<NavbarDecorationProps> = ({ type }) => {
  switch (type) {
    case 'santa-cap':
      return <SantaCap />;
    default:
      return null;
  }
};
