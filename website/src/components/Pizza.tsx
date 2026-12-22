/** Same pizza as the Recursion workbook. t = any of c (cheese), o (olives), p (paneer). */
export function Pizza({ t = "", size }: { t?: string; size: number }) {
  return (
    <svg viewBox="-50 -50 100 100" width={size} height={size} aria-hidden>
      <circle r="50" fill="#D98A3D" />
      <circle r="41" fill="#E2502B" />
      {t.includes("c") && (
        <path d="M0-37C14-39 24-28 31-22C40-13 34-2 37 8C39 20 26 24 20 32C10 40-2 33-12 36C-25 36-28 22-34 14C-40 3-33-8-31-18C-26-32-12-32 0-37Z" fill="#FFCB3D" />
      )}
      {t.includes("o") &&
        [[-16, -18], [17, -11], [-3, 22]].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="7" fill="none" stroke="#2F4A1E" strokeWidth="5.5" />
        ))}
      {t.includes("p") &&
        [[3, -27, 12], [-25, 4, -14], [19, 16, 20], [0, 1, 35]].map(([x, y, d]) => (
          <rect key={x} x={x - 6.5} y={y - 6.5} width="13" height="13" rx="2.5" fill="#fff" stroke="#15110E" strokeWidth="1.6" transform={`rotate(${d} ${x} ${y})`} />
        ))}
    </svg>
  );
}
