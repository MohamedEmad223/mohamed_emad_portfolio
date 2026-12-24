/* ─── BRAND ICONS & STORE BADGES ───
 * lucide-react v1 dropped all brand icons, so the social logos below are inline
 * SVGs (paths from simple-icons). Add new brand logos here following the same
 * pattern rather than importing them from lucide.
 */

export const XIcon = ({ size = 20 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export const Github = ({ size = 20 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222 0 1.606-.014 2.898-.014 3.293 0 .322.216.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

export const Linkedin = ({ size = 20 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
  </svg>
);

export const Facebook = ({ size = 20 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

export const Instagram = ({ size = 20 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
  </svg>
);

export const GooglePlayBadge = () => (
  <svg direction="ltr" viewBox="0 0 135 40" width={135} height={40} role="img" aria-label="Get it on Google Play">
    <rect x="0.5" y="0.5" width="134" height="39" rx="6" fill="#000" stroke="#A6A6A6" />
    {/* Official multicolor Google Play mark */}
    <g transform="translate(11,8) scale(0.047)">
      <path fill="#00D4FF" d="M48 24.6C42.4 30.4 39.1 39.6 39.1 51.4v409.2c0 11.8 3.3 21 8.9 26.8l1.4 1.3 229.2-229.2v-5.4L49.4 23.3z" />
      <path fill="#FFD600" d="M355.5 333.4 279 256.9v-5.4l76.5-76.5 1.7 1 90.7 51.5c25.9 14.7 25.9 38.8 0 53.6l-90.6 51.3z" />
      <path fill="#FF3A44" d="M357.2 332.4 279 254.2 48 485.2c8.6 9 22.6 10.1 34.5 1.3z" />
      <path fill="#00E676" d="M357.2 179.6 82.5 25.5C70.6 16.7 56.6 17.8 48 26.8l231 231z" />
    </g>
    <text x="44" y="16" fill="#fff" fontSize="6.5" letterSpacing="0.5" fontFamily="'Roboto','Helvetica Neue',Arial,sans-serif">GET IT ON</text>
    <text x="43" y="31" fill="#fff" fontSize="15" fontWeight="500" fontFamily="'Roboto','Helvetica Neue',Arial,sans-serif">Google Play</text>
  </svg>
);

export const AppStoreBadge = () => (
  <svg direction="ltr" viewBox="0 0 135 40" width={135} height={40} role="img" aria-label="Download on the App Store">
    <rect x="0.5" y="0.5" width="134" height="39" rx="6" fill="#000" stroke="#A6A6A6" />
    {/* Apple logo */}
    <path fill="#fff" transform="translate(10,9) scale(0.92)"
      d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
    <text x="40" y="16" fill="#fff" fontSize="6.5" fontFamily="'Helvetica Neue',Arial,sans-serif">Download on the</text>
    <text x="39" y="31" fill="#fff" fontSize="16" fontWeight="500" fontFamily="'Helvetica Neue',Arial,sans-serif">App Store</text>
  </svg>
);

/* For apps distributed from their own site instead of a store. */
export const ApkBadge = () => (
  <svg direction="ltr" viewBox="0 0 135 40" width={135} height={40} role="img" aria-label="Download the Android APK">
    <rect x="0.5" y="0.5" width="134" height="39" rx="6" fill="#000" stroke="#A6A6A6" />
    <path fill="none" stroke="#00E676" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" d="M21 10v13m-6-5.5 6 6 6-6M12.5 29.5h17" />
    <text x="40" y="16" fill="#fff" fontSize="6.5" letterSpacing="0.5" fontFamily="'Roboto','Helvetica Neue',Arial,sans-serif">DOWNLOAD THE</text>
    <text x="39" y="31" fill="#fff" fontSize="15" fontWeight="500" fontFamily="'Roboto','Helvetica Neue',Arial,sans-serif">Android APK</text>
  </svg>
);
