export const config = {
  showDevTools: import.meta.env.VITE_SHOW_DEV_TOOLS === 'true',
  apiUrl: (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, ''),
} as const
