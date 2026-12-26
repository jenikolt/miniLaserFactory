const s = (d: string) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
export const ICON: Record<string, string> = {
  home: s('<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>'),
  xray: s('<path d="M9 3h6M10 3v5l-3 3v4h10v-4l-3-3V3M12 15v3"/><path d="M8.5 21l1.500-2M12 18.500V22M15.500 21L14 19"/>'),
  journal: s('<path d="M12 6.500C10 5 7 4.500 4 5v13c3-.500 6 0 8 1.500 2-1.500 5-2 8-1.500V5c-3-.500-6 0-8 1.500zM12 6.500v13"/>'),
  night: s('<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z"/>'),
  mute: s(
    '<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path class="w" d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/><path class="c" d="M16 9.500l5 5M21 9.500l-5 5"/>',
  ),
  menu: s('<path d="M5 7h14M5 12h14M5 17h14"/>'),
  close: s('<path d="M6 6l12 12M18 6L6 18"/>'),
};
