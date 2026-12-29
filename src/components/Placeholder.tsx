/** Stands in for a screenshot of an app that isn't built yet: a report figure traced to its filing. No real data. */
export function Placeholder() {
  return (
    <svg className="placeholder" viewBox="0 0 1280 800" aria-hidden="true">
      <rect width="1280" height="800" fill="#1e2633" />

      <g fill="#283346" stroke="#3b485e" strokeWidth="2">
        <rect x="110" y="110" width="500" height="560" rx="20" />
        <rect x="790" y="190" width="380" height="480" rx="20" />
      </g>

      <g fill="#46546c">
        <rect x="160" y="168" width="230" height="26" rx="13" fill="#8da3c7" />
        <rect x="160" y="232" width="400" height="14" rx="7" />
        <rect x="160" y="264" width="350" height="14" rx="7" />
        <rect x="160" y="540" width="70" height="80" rx="8" />
        <rect x="250" y="500" width="70" height="120" rx="8" />
        <rect x="340" y="460" width="70" height="160" rx="8" />
        <rect x="430" y="410" width="70" height="210" rx="8" fill="#8da3c7" />
        <rect x="840" y="244" width="150" height="20" rx="10" />
        <rect x="840" y="300" width="280" height="14" rx="7" />
        <rect x="840" y="334" width="240" height="14" rx="7" />
        <rect x="840" y="462" width="280" height="14" rx="7" />
        <rect x="840" y="496" width="210" height="14" rx="7" />
        <rect x="840" y="530" width="260" height="14" rx="7" />
      </g>

      <rect x="826" y="374" width="308" height="62" rx="12" fill="#a9c1e8" fillOpacity="0.16" stroke="#a9c1e8" strokeWidth="3" />
      <rect x="850" y="398" width="190" height="14" rx="7" fill="#a9c1e8" />
      <path d="M465 372C465 320 720 330 822 402" fill="none" stroke="#a9c1e8" strokeWidth="4" strokeDasharray="4 13" strokeLinecap="round" />
      <circle cx="465" cy="378" r="12" fill="#a9c1e8" />

      <text x="640" y="748" textAnchor="middle" fill="#c3cad6" fontSize="46" fontWeight="500">
        Actively building. Screenshots coming soon.
      </text>
    </svg>
  );
}
