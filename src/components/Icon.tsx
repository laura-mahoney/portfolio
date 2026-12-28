/** Line icons on a 24px grid. Decorative only: the text beside each one carries the meaning. */
const PATHS = {
  megaphone: 'M4 10v4a1 1 0 0 0 1 1h3l9 4V5L8 9H5a1 1 0 0 0-1 1ZM8 15l1 5h2.5l-1-4M20.5 10v4',
  house: 'M3.5 11.5 12 4l8.5 7.5M6 9.5V20h12V9.5M10 20v-6h4v6',
  bank: 'M3.5 9 12 4l8.5 5ZM6 9v8M10 9v8M14 9v8M18 9v8M4 17h16M3 20h18',
  cap: 'M2.5 9.5 12 5l9.5 4.5L12 14ZM6.5 11.5V16c3 2.7 8 2.7 11 0v-4.5M21.5 9.5V15',
  window: 'M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM3 9h18M9 9v11',
  sparkle: 'm11 4 1.8 5.2L18 11l-5.2 1.8L11 18l-1.8-5.2L4 11l5.2-1.8ZM19 15.5v5M16.5 18h5',
  database:
    'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3ZM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
  compass: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM15.5 8.5l-2 5-5 2 2-5Z',
  paw: 'M12 12c-2.5 0-5 2.6-5 5 0 1.6 1.2 2.5 2.6 2.5 1 0 1.6-.5 2.4-.5s1.4.5 2.4.5c1.4 0 2.6-.9 2.6-2.5 0-2.4-2.5-5-5-5ZM5 9a1.6 1.6 0 1 0 0 3.2A1.6 1.6 0 0 0 5 9ZM9 4.5a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2ZM15 4.5a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2ZM19 9a1.6 1.6 0 1 0 0 3.2A1.6 1.6 0 0 0 19 9Z',
};

export type IconName = keyof typeof PATHS;

export function Icon({ name }: { name: IconName }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}
