import React from 'react';

const baseProps = (size = 20, className = '') => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  className,
  'aria-hidden': 'true',
});

export function Icon({ name, size = 20, className = '' }) {
  switch (name) {
    case 'shield':
      return (
        <svg {...baseProps(size, className)}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case 'chart':
      return (
        <svg {...baseProps(size, className)}>
          <path d="M3 3v18h18" />
          <path d="m19 9-5 5-4-4-3 3" />
        </svg>
      );
    case 'crown':
      return (
        <svg {...baseProps(size, className)}>
          <path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7z" />
          <path d="M5 20h14" />
        </svg>
      );
    case 'compass':
      return (
        <svg {...baseProps(size, className)}>
          <circle cx="12" cy="12" r="9" />
          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
        </svg>
      );
    case 'trending':
      return (
        <svg {...baseProps(size, className)}>
          <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
          <polyline points="16 7 22 7 22 13" />
        </svg>
      );
    case 'sparkles':
      return (
        <svg {...baseProps(size, className)}>
          <path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z" />
          <path d="M19 3v4" />
          <path d="M21 5h-4" />
        </svg>
      );
    case 'heart':
      return (
        <svg {...baseProps(size, className)}>
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </svg>
      );
    case 'gem':
      return (
        <svg {...baseProps(size, className)}>
          <path d="M6 3h12l4 6-10 13L2 9Z" />
          <path d="M11 3 8 9l4 13 4-13-3-6" />
          <path d="M2 9h20" />
        </svg>
      );
    case 'target':
      return (
        <svg {...baseProps(size, className)}>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" r="1.5" />
        </svg>
      );
    case 'book':
      return (
        <svg {...baseProps(size, className)}>
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        </svg>
      );
    case 'landmark':
      return (
        <svg {...baseProps(size, className)}>
          <line x1="3" y1="22" x2="21" y2="22" />
          <line x1="6" y1="18" x2="6" y2="11" />
          <line x1="10" y1="18" x2="10" y2="11" />
          <line x1="14" y1="18" x2="14" y2="11" />
          <line x1="18" y1="18" x2="18" y2="11" />
          <polygon points="12 2 20 7 4 7" />
        </svg>
      );
    case 'file':
      return (
        <svg {...baseProps(size, className)}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="8" y1="13" x2="16" y2="13" />
          <line x1="8" y1="17" x2="13" y2="17" />
        </svg>
      );
    case 'users':
      return (
        <svg {...baseProps(size, className)}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case 'mail':
      return (
        <svg {...baseProps(size, className)}>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      );
    case 'phone':
      return (
        <svg {...baseProps(size, className)}>
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      );
    case 'map-pin':
      return (
        <svg {...baseProps(size, className)}>
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      );
    case 'arrow-right':
      return (
        <svg {...baseProps(size, className)}>
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      );
    case 'arrow-up':
      return (
        <svg {...baseProps(size, className)}>
          <line x1="12" y1="19" x2="12" y2="5" />
          <polyline points="5 12 12 5 19 12" />
        </svg>
      );
    case 'check':
      return (
        <svg {...baseProps(size, className)}>
          <polyline points="20 6 9 17 4 12" />
        </svg>
      );
    case 'alert':
      return (
        <svg {...baseProps(size, className)}>
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      );
    case 'download':
      return (
        <svg {...baseProps(size, className)}>
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
      );
    case 'send':
      return (
        <svg {...baseProps(size, className)}>
          <line x1="22" y1="2" x2="11" y2="13" />
          <polygon points="22 2 15 22 11 13 2 9 22 2" />
        </svg>
      );
    case 'close':
      return (
        <svg {...baseProps(size, className)}>
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      );
    case 'menu':
      return (
        <svg {...baseProps(size, className)}>
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      );
    case 'chevron-down':
      return (
        <svg {...baseProps(size, className)}>
          <polyline points="6 9 12 15 18 9" />
        </svg>
      );
    case 'award':
      return (
        <svg {...baseProps(size, className)}>
          <circle cx="12" cy="8" r="6" />
          <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
        </svg>
      );
    case 'briefcase':
      return (
        <svg {...baseProps(size, className)}>
          <rect x="2" y="7" width="20" height="14" rx="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      );
    case 'graduation':
      return (
        <svg {...baseProps(size, className)}>
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
      );
    case 'refresh':
      return (
        <svg {...baseProps(size, className)}>
          <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
          <path d="M21 3v5h-5" />
          <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
          <path d="M8 16H3v5" />
        </svg>
      );
    case 'external':
      return (
        <svg {...baseProps(size, className)}>
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
          <polyline points="15 3 21 3 21 9" />
          <line x1="10" y1="14" x2="21" y2="3" />
        </svg>
      );
    default:
      return (
        <svg {...baseProps(size, className)}>
          <circle cx="12" cy="12" r="9" />
        </svg>
      );
  }
}

export function WhatsAppIcon({ size = 24, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.347.614 4.64 1.787 6.667L2.667 29.333l6.853-1.786A13.28 13.28 0 0 0 16.004 29.333c7.36 0 13.333-5.973 13.333-13.333S23.364 2.667 16.004 2.667Zm0 24.213a10.84 10.84 0 0 1-5.533-1.52l-.4-.24-4.067 1.067 1.08-3.96-.267-.413a10.827 10.827 0 0 1-1.667-5.814c0-6 4.88-10.88 10.88-10.88 2.907 0 5.64 1.134 7.694 3.187a10.81 10.81 0 0 1 3.186 7.693c0 6-4.893 10.88-10.906 10.88Zm5.973-8.147c-.32-.16-1.933-.96-2.24-1.067-.293-.107-.52-.16-.733.16-.214.32-.84 1.067-1.04 1.28-.187.227-.387.253-.707.093-.32-.16-1.373-.506-2.626-1.626-.974-.867-1.627-1.934-1.814-2.254-.186-.32-.026-.493.134-.653.146-.147.32-.387.493-.573.16-.2.213-.334.32-.547.107-.227.053-.413-.027-.573-.08-.16-.733-1.774-1.013-2.427-.267-.64-.533-.547-.733-.56h-.627c-.213 0-.573.08-.867.4-.293.32-1.133 1.107-1.133 2.707s1.16 3.146 1.32 3.36c.16.213 2.28 3.48 5.533 4.88.774.333 1.374.533 1.84.68.774.24 1.48.213 2.04.133.627-.093 1.934-.787 2.2-1.56.267-.76.267-1.413.187-1.56-.08-.133-.293-.213-.613-.373Z" />
    </svg>
  );
}
