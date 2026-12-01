const flowers = [
  { x: 290, y: 145, color: "ref-garden-flower-red" },
  { x: 365, y: 122, color: "ref-garden-flower-yellow" },
  { x: 425, y: 175, color: "ref-garden-flower-white" },
  { x: 480, y: 145, color: "ref-garden-flower-red" },
  { x: 718, y: 155, color: "ref-garden-flower-yellow" },
  { x: 775, y: 126, color: "ref-garden-flower-white" },
  { x: 840, y: 171, color: "ref-garden-flower-red" },
  { x: 918, y: 134, color: "ref-garden-flower-yellow" },
];

export function Garden() {
  return (
    <svg className="ref-garden" viewBox="0 0 1200 240" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path className="ref-garden-distant" d="M0 127C90 123 125 44 235 53S380 135 480 107S650 48 770 66S980 130 1070 88S1160 77 1200 91V240H0Z" />
      <path className="ref-garden-light" d="M0 161C115 169 161 87 280 89S450 144 560 133S730 77 865 96S1060 152 1200 111V240H0Z" />
      <path className="ref-garden-middle" d="M0 180C105 164 218 117 338 128S490 184 620 153S803 115 922 137S1092 190 1200 150V240H0Z" />
      <path className="ref-garden-front" d="M0 209C138 149 230 177 350 187S516 165 615 175S790 205 892 178S1086 156 1200 198V240H0Z" />
      <g className="ref-garden-shrub">
        <path d="M322 150C299 150 294 130 306 118C298 99 319 88 332 98C344 72 373 88 371 105C391 101 403 125 388 139C373 150 347 153 322 150Z" />
        <path d="M820 150C803 145 795 127 810 117C804 98 825 89 840 99C853 80 879 92 877 112C900 109 908 132 893 145C875 154 844 155 820 150Z" />
      </g>
      <g className="ref-garden-grass" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M337 142l-5-17m5 17 9-23m-9 23 15-10M856 142l-7-18m7 18 5-26m-5 26 14-12" />
        <path d="M258 173l-6-12m6 12 4-17m-4 17 10-9M454 193l-5-10m5 10 3-14m-3 14 9-8M743 190l-5-11m5 11 4-16m-4 16 10-8M967 180l-6-12m6 12 3-16m-3 16 9-7" />
      </g>
      {flowers.map(({ x, y, color }) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path className="ref-garden-stem" d="M0 0Q4 10 1 19M2 13Q-10 13-8 6Q0 5 2 13M2 16Q12 14 10 9Q3 9 2 16" />
          <g className={color}>
            <ellipse cy="-6" rx="3.5" ry="5" />
            <ellipse cx="6" cy="-1" rx="5" ry="3.5" transform="rotate(-20 6 -1)" />
            <ellipse cx="4" cy="5" rx="3.5" ry="5" transform="rotate(-30 4 5)" />
            <ellipse cx="-4" cy="5" rx="3.5" ry="5" transform="rotate(30 -4 5)" />
            <ellipse cx="-6" cy="-1" rx="5" ry="3.5" transform="rotate(20 -6 -1)" />
          </g>
          <circle className="ref-garden-flower-center" r="3" />
        </g>
      ))}
      <path className="ref-garden-fade" d="M0 223C115 200 258 205 393 216S632 224 772 213S1060 204 1200 228V240H0Z" />
    </svg>
  );
}