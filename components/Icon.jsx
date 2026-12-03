const paths = {
  home: <path d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" />,
  building: (
    <>
      <rect x="4" y="2" width="16" height="20" rx="1" />
      <path d="M9 6h1M14 6h1M9 10h1M14 10h1M9 14h1M14 14h1M10 22v-4h4v4" />
    </>
  ),
  key: (
    <>
      <circle cx="7.5" cy="15.5" r="4.5" />
      <path d="M10.7 12.3 21 2M17 6l3 3M15 8l2 2" />
    </>
  ),
  sofa: <path d="M4 11V8a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v3M2 13a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v5H2zM5 18v2M19 18v2" />,
  hammer: <path d="m15 12-9.5 9.5a2.1 2.1 0 0 1-3-3L12 9M17.6 15 22 10.6 15.4 4a5 5 0 0 0-7 0l-.4.4 3.6 1 1.4 1.4-.4 2.6z" />,
  ruler: <path d="M3 17 17 3l4 4L7 21zM7.5 12.5l2 2M10.5 9.5l2 2M13.5 6.5l2 2" />,
  road: <path d="M5 21 9 3M19 21 15 3M12 5v2M12 10.5v2M12 16v2.5" />,
  clipboard: (
    <>
      <rect x="5" y="4" width="14" height="18" rx="2" />
      <path d="M9 4V2.5h6V4M9 11h6M9 15h4" />
    </>
  ),
  rupee: <path d="M6 4h12M6 9h12M9 4c6 0 6 10 0 10H6l9 7" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  shield: <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6zM9 12l2 2 4-4" />,
  helmet: <path d="M3 18h18M5 18v-3a7 7 0 0 1 14 0v3M10 8.4V5h4v3.4" />,
  chart: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  check: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12 3 3 5-6" />
    </>
  ),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  arrowUpRight: <path d="M7 17 17 7M8 7h9v9" />,
  phone: <path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  pin: (
    <>
      <path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  chat: <path d="M4 20l1.4-4A8 8 0 1 1 8 18.7zM9 10h6M9 13h4" />,
  menu: <path d="M4 8h16M4 16h16" />,
  award: (
    <>
      <circle cx="12" cy="9" r="6" />
      <path d="m9.5 9 1.8 1.8L15 7.2M8.5 14 7 22l5-2.5L17 22l-1.5-8" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.2a6.5 6.5 0 0 1 3.5 5.8" />
    </>
  ),
  warehouse: <path d="M2 21V9l10-6 10 6v12M6 21v-8h12v8M6 16h12M10 21v-3M14 21v-3" />,
  facade: (
    <>
      <rect x="4" y="2" width="16" height="20" rx="1" />
      <path d="M4 8h16M4 14h16M10 2v20M15 2v20" />
    </>
  ),
  panels: (
    <>
      <rect x="3" y="3" width="8" height="8" rx="1" />
      <rect x="13" y="3" width="8" height="8" rx="1" />
      <rect x="3" y="13" width="8" height="8" rx="1" />
      <rect x="13" y="13" width="8" height="8" rx="1" />
    </>
  ),
  glass: (
    <>
      <rect x="4" y="2" width="16" height="20" rx="1" />
      <path d="M8 14l5-5M10 18l7-7M8 9l2-2" />
    </>
  ),
  layers: <path d="m12 3 9 5-9 5-9-5zM3 13l9 5 9-5M3 17.5l9 5 9-5" />,
  window: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="1" />
      <path d="M12 3v18M4 12h16M2 21h20" />
    </>
  ),
  beam: <path d="M4 4h16M4 20h16M9 4v16M15 4v16M9 9h6M9 15h6" />,
  grid: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="1" />
      <path d="M9 3v18M15 3v18M3 9h18M3 15h18" />
    </>
  ),
  skylight: <path d="M2 20 12 6l10 14zM12 6V2M7 13h10M5 4l1.5 1.5M19 4l-1.5 1.5" />,
  shower: <path d="M4 22V5a2 2 0 0 1 2-2h2a3 3 0 0 1 3 3v1M8 7h6M10 11v1M13 11v1M16 11v1M10 15v1M13 15v1M16 15v1" />,
  railing: <path d="M3 7h18M3 21h18M5 7v14M19 7v14M9.5 7v14M14.5 7v14" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  chevronLeft: <path d="m15 6-6 6 6 6" />,
  chevronRight: <path d="m9 6 6 6-6 6" />,
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" />
    </>
  ),
  expand: <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />,
  facebook: <path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V9H6.5v3.5H9V21h3.5v-8.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15z" />,
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".6" fill="currentColor" />
    </>
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M7.5 10.5v6M7.5 7.5v.01M11 16.5v-6M11 13.5a2.5 2.5 0 0 1 5 0v3" />
    </>
  ),
  youtube: (
    <>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="M10 9.5v5l4.5-2.5z" fill="currentColor" />
    </>
  ),
  close: <path d="M6 6l12 12M18 6 6 18" />,
  // used by "Lift Glazing Work" and "Glass Partition & Patch Fitting Works" in lib/data.js
  'panels-top-left': (
    <>
      <rect x="3" y="3" width="18" height="18" rx="1" />
      <path d="M3 9h18M9 9v12M13 13l3-3M13 17l5-5" />
    </>
  ),
};

export default function Icon({ name, className = 'h-6 w-6', strokeWidth = 1.6 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name] || null}
    </svg>
  );
}