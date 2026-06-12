export const FPS = 30;

// Timing in frames (seconds * FPS)
// [2.6s, 2.4s, 1.6s, 1.5s, 3.2s, 2.4s, 3.0s (End Screen)]
export const STEP_DURATIONS = [
  Math.floor(2.5 * FPS), // Intro Scene
  Math.floor(2.6 * FPS),
  Math.floor(2.4 * FPS),
  Math.floor(1.6 * FPS),
  Math.floor(1.5 * FPS),
  Math.floor(3.2 * FPS),
  Math.floor(2.4 * FPS),
  Math.floor(3.0 * FPS),
];

export const TOTAL_DURATION = STEP_DURATIONS.reduce((a, b) => a + b, 0);

export const BRAND_COLORS = {
  primary: '#0066FF',
  background: '#FFFCF5',
  text: '#111827',
  textLight: '#4B5563',
  slate: {
    50: '#F8FAFC',
    100: '#F1F5F9',
    200: '#E2E8F0',
    300: '#CBD5E1',
    400: '#94A3B8',
    500: '#64748B',
    600: '#475569',
    700: '#334155',
    800: '#1E293B',
    900: '#0F172A',
  },
};

export const SPRING_CONFIG = {
  damping: 100,
  stiffness: 200,
  mass: 0.5,
};

export const STEPS = [
  {
    title: 'Tap NFC card or Scan QR Code',
    desc: 'Premium vCardly NFC card with encrypted chip technology.',
  },
  {
    title: 'Tap Notification on screen',
    desc: 'Native iOS/Android browser notification for instant access.',
  },
  {
    title: 'Secure Resolving',
    desc: 'Cloud-based URL resolving with browser history integration.',
  },
  {
    title: 'Immersive Profile',
    desc: 'Rich profile view with 5+ links, socials, and company bio.',
  },
  {
    title: 'Contact Drawer',
    desc: 'Native contact UI simulation with verified data mapping.',
  },
  {
    title: 'Final Connection',
    desc: 'Optimized save confirmation for frictionless networking.',
  },
];
