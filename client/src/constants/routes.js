export const ROUTES = {
  DASHBOARD: '/',
  SCANNER: '/scanner',
  JD_MATCHER: '/matcher',
  ANALYTICS: '/analytics',
  TRACKER: '/tracker',
  COVER_LETTER: '/cover-letter',
  SETTINGS: '/settings',
  AUTH: '/auth',
};

export const NAV_ITEMS = [
  { path: ROUTES.DASHBOARD, label: 'Dashboard', icon: 'LayoutDashboard' },
  { path: ROUTES.SCANNER, label: 'Resume Scanner', icon: 'FileSearch' },
  { path: ROUTES.JD_MATCHER, label: 'JD Matcher', icon: 'GitCompare' },
  { path: ROUTES.ANALYTICS, label: 'Skill Analytics', icon: 'BarChart3' },
  { path: ROUTES.TRACKER, label: 'Job Tracker', icon: 'Briefcase' },
  { path: ROUTES.COVER_LETTER, label: 'Cover Letters', icon: 'FileText' },
  { path: ROUTES.SETTINGS, label: 'Settings', icon: 'Settings' },
];
