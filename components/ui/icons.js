const iconMap = {
  target: (
    <path d="M12 3a9 9 0 1 0 9 9h-2a7 7 0 1 1-7-7V3Zm0 4a5 5 0 1 0 5 5h-2a3 3 0 1 1-3-3V7Zm0-4v5h5" />
  ),
  spark: (
    <path d="M12 2l2.4 5.6L20 10l-5.6 2.4L12 18l-2.4-5.6L4 10l5.6-2.4L12 2Zm-7 14 1.2 2.8L9 20l-2.8 1.2L5 24l-1.2-2.8L1 20l2.8-1.2L5 16Z" />
  ),
  flow: (
    <path d="M6 6h5a3 3 0 1 1 0 6H8a3 3 0 1 0 0 6h10m0 0-3-3m3 3-3 3M6 6l3-3M6 6l3 3" />
  ),
  pulse: (
    <path d="M2 12h4l2.5-5 3 10 2.5-5H22" />
  ),
  window: (
    <path d="M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5Zm0 4h18M8 3v6" />
  ),
  orbit: (
    <path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M3 12c0-4.97 4.03-9 9-9s9 4.03 9 9-4.03 9-9 9-9-4.03-9-9Zm9-9v18M3 12h18" />
  ),
  check: <path d="M20 6 9 17l-5-5" />,
  arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
};

export function Icon({ name, className = "h-5 w-5" }) {
  const shape = iconMap[name] ?? iconMap.target;

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {shape}
    </svg>
  );
}
