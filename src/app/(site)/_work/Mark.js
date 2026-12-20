const lines = {
  phone: "M5 3h3l2 5-2 2c1.4 2.7 3.3 4.6 6 6l2-2 5 2v3c0 1.1-.9 2-2 2C11 21 3 13 3 5c0-1.1.9-2 2-2Z M14 3a7 7 0 0 1 7 7 M14 7a3 3 0 0 1 3 3",
  approval: "M12 2 4 5v6c0 5 3.5 8.5 8 11 4.5-2.5 8-6 8-11V5z M8.5 11.5l2.5 2.5 4.5-5",
  change: "M3 4h6v6H3z M15 14h6v6h-6z M6 10v4a3 3 0 0 0 3 3h6 M14 4h7 M14 8h5",
  pulse: "M2 12h5l3-9 4 18 3-9h5",
  right: "M4 12h16m-6-6 6 6-6 6",
  back: "M20 12H4m6-6-6 6 6 6",
  again: "M3 10a9 9 0 1 1 1 7 M3 4v6h6",
  plus: "M5 12h14M12 5v14",
  check: "m4 12 5 5 11-11",
  list: "M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6",
  down: "M6 9l6 6 6-6",
  record: "M5 3h14v18H5z M9 8h6 M9 12h6 M9 16h3",
  flag: "M12 3l10 18H2L12 3Z M12 10v4 M12 17v.2",
};

export default function Mark({ name, size = 19 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"
      strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={lines[name]} />
    </svg>
  );
}
