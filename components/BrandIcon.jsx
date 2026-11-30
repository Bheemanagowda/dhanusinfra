/**
 * Full-colour social icons (brand colours) for links to the company's profiles.
 * name: 'whatsapp' | 'facebook' | 'instagram' | 'linkedin' | 'youtube'
 */
export default function BrandIcon({ name, className = 'h-10 w-10' }) {
  const common = { viewBox: '0 0 40 40', className, 'aria-hidden': true };

  switch (name) {
    case 'whatsapp':
      return (
        <svg {...common}>
          <circle cx="20" cy="20" r="20" fill="#25D366" />
          <path
            d="M20 9.5a10.4 10.4 0 0 0-8.9 15.8L9.6 30.5l5.3-1.4A10.4 10.4 0 1 0 20 9.5z"
            fill="none"
            stroke="#fff"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M16.3 15.1c.3-.6.6-.6.9-.6h.7c.2 0 .5 0 .7.5l.9 2.2c.1.3.1.5-.1.7l-.6.8c-.2.2-.2.4-.1.6.7 1.2 1.7 2.2 2.9 2.9.2.1.4.1.6-.1l.9-1c.2-.2.4-.3.7-.2l2.2 1c.3.1.4.3.4.6 0 1-.7 2-1.7 2.3-1 .3-2.7.2-5.1-1.3-2.2-1.4-3.6-3.5-4-4.7-.5-1.5-.3-2.8.3-3.7z"
            fill="#fff"
          />
        </svg>
      );
    case 'facebook':
      return (
        <svg {...common}>
          <circle cx="20" cy="20" r="20" fill="#1877F2" />
          <path d="M22.4 31V21.6h3.1l.5-3.7h-3.6v-2.3c0-1.1.3-1.8 1.8-1.8H26v-3.3a25 25 0 0 0-2.8-.1c-2.8 0-4.6 1.7-4.6 4.8v2.7h-3.1v3.7h3.1V31z" fill="#fff" />
        </svg>
      );
    case 'instagram':
      return (
        <svg {...common}>
          <defs>
            <radialGradient id="ig-grad" cx="0.3" cy="1.05" r="1.2">
              <stop offset="0" stopColor="#FED576" />
              <stop offset="0.26" stopColor="#F47133" />
              <stop offset="0.6" stopColor="#BC3081" />
              <stop offset="1" stopColor="#4C63D2" />
            </radialGradient>
          </defs>
          <rect width="40" height="40" rx="11" fill="url(#ig-grad)" />
          <rect x="10" y="10" width="20" height="20" rx="6" fill="none" stroke="#fff" strokeWidth="2.2" />
          <circle cx="20" cy="20" r="4.8" fill="none" stroke="#fff" strokeWidth="2.2" />
          <circle cx="25.6" cy="14.4" r="1.4" fill="#fff" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg {...common}>
          <rect width="40" height="40" rx="9" fill="#0A66C2" />
          <rect x="10.5" y="16.5" width="4" height="13" fill="#fff" />
          <circle cx="12.5" cy="12" r="2.4" fill="#fff" />
          <path d="M18 16.5h3.8v1.8c.6-1.1 2-2.1 4-2.1 3.6 0 4.2 2.3 4.2 5.4v7.9h-4v-7c0-1.6-.1-3-1.8-3-1.8 0-2.2 1.3-2.2 2.9v7.1h-4z" fill="#fff" />
        </svg>
      );
    case 'youtube':
      return (
        <svg {...common}>
          <circle cx="20" cy="20" r="20" fill="#FF0000" />
          <rect x="8.5" y="12.5" width="23" height="15" rx="4.5" fill="#fff" />
          <path d="M17.6 16.3v7.4l6.4-3.7z" fill="#FF0000" />
        </svg>
      );
    default:
      return null;
  }
}
