function TreeCluster({
  x,
  y,
  scale = 1,
  tone = "#6ee7b7",
}: {
  x: number;
  y: number;
  scale?: number;
  tone?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x={-2} y={6} width={4} height={10} rx={1.5} fill="#a8a29e" />
      <circle cx={-7} cy={2} r={9} fill={tone} opacity={0.85} />
      <circle cx={7} cy={2} r={9} fill={tone} opacity={0.85} />
      <circle cx={0} cy={-6} r={11} fill={tone} />
    </g>
  );
}

// Traced from the real outline of Castle Semple Loch, Lochwinnoch
// (OpenStreetMap relation 15980848), projected from lat/lon with a
// cos(latitude) correction so the shape isn't stretched east-west.
const LOCH_OUTER =
  "M250 762.36 L273.13 787.72 L269.13 800.63 L258.79 801.92 L278.02 825.82 L280.74 825.82 L282.56 824.83 L286.61 822.52 L290.16 819.79 L295.85 817.81 L301.8 815.17 L307.16 815.58 L312.94 814.18 L320.12 812.86 L324.17 811.7 L327.39 808.81 L339.52 806.25 L351.41 803.2 L361.15 797.66 L366.27 786.27 L378 774.79 L385.59 766.87 L391.37 756.21 L391.95 749.86 L392.36 742.42 L396.08 739.12 L398.14 738.79 L401.44 737.72 L404.66 735.08 L406.89 735.57 L405.82 741.43 L410.6 745.64 L406.96 757.81 L407.96 762.98 L402.76 782.96 L417.95 785.61 L450.73 739.54 L494.1 705.27 L510.97 718.88 L547.07 714.99 L583.91 701.29 L659.1 733.86 L688.98 707.36 L709.43 646.52 L747.18 631.32 L789.79 600.82 L794.73 595.9 L824.63 566.12 L853.82 520.8 L887.67 465.33 L939.32 421.82 L964.83 392.9 L1021.48 337.22 L1056.25 287.73 L1067.67 281.27 L1097.25 264.56 L1148.76 228.57 L1171.74 214.59 L1172.72 214.65 L1174.08 217.21 L1177.71 217.7 L1179.89 215.64 L1181.88 213.91 L1182.57 211.16 L1182.94 207.89 L1196.35 199.78 L1199.21 198.79 L1205.43 198.92 L1209.61 196.65 L1212.6 197.11 L1215.38 197.43 L1219.14 195.92 L1221.76 195.86 L1222.5 193.77 L1223.72 191.69 L1230.06 189.9 L1234.99 191.05 L1238.79 189.88 L1241.33 188.45 L1245.13 186.98 L1245.87 185.76 L1245.21 184.14 L1243.6 182.7 L1239.58 181.29 L1236.01 179.87 L1236.63 178.24 L1252.68 169.66 L1281.08 144.97 L1255.65 145.39 L1230.36 157.12 L1229.58 149.77 L1271.08 119.45 L1332.28 95.74 L1350 89.42 L1348.66 84.23 L1347.97 80 L1326.12 84.96 L1272.95 96.96 L1209.47 112.65 L1162.88 135.35 L1139.37 147.2 L1098.93 169.15 L1060.65 193.02 L1035.75 209.83 L1013.1 224.46 L988.43 244.81 L943.9 280.75 L918.49 305.69 L892.52 332.15 L865.66 353.9 L854.42 358.92 L840.85 359.54 L829.62 359.91 L819.86 361.74 L811.06 365.45 L802.78 368.4 L792.87 372.48 L782.75 379.34 L770.37 379.38 L763.89 375.21 L760.92 369.87 L755.41 363.97 L749.74 361.4 L735.78 362.98 L724.8 371.29 L720.15 370.91 L710 370.1 L691.16 399.86 L664.96 424.17 L636.42 435.82 L627.54 439.44 L599.81 445.71 L558.18 448.4 L538.97 454 L517.2 462.16 L511.59 466.36 L505.37 469.24 L501.28 469.83 L500.89 469.97 L495.11 471.97 L486.6 479.94 L485.38 482.44 L466.26 501.9 L453.31 509.9 L441.21 520.15 L438.21 521.44 L429.89 522.86 L409.46 531.46 L407.01 533.94 L369.91 547.94 L363.49 554.84 L362.9 555.35 L362.31 555.86 L352.69 562.56 L349.98 567.26 L349.61 567.93 L349.2 568.63 L348.71 569.48 L347.28 570.61 L345.61 571.92 L338.36 573.99 L337.76 574.22 L337.08 574.45 L332.28 575.13 L305.94 586.29 L300.33 589.96 L296.65 592.7 L293.07 596.08 L289.01 600.21 L285.49 605.51 L281.6 609.37 L276.94 618.31 L276.06 619.3 L275.18 619.64 L273.5 619.4 L266.77 635.58 L267.49 643.6 L257.44 692.56 L257.5 726.46 L250.26 746.11 L250 762.36 Z";

const LOCH_ISLAND_HOLE =
  "M1029.82 236.12 L1054.94 216.64 L1058.49 217.45 L1057.84 224.69 L1046.41 236.6 L1030.95 240.79 L1029.82 236.12 Z";

const shorelineTrees = [
  { x: 231.5, y: 774.3, scale: 0.85, tone: "#34d399" },
  { x: 290.6, y: 830.1, scale: 0.75, tone: "#5eead4" },
  { x: 375.2, y: 771.1, scale: 0.9, tone: "#6ee7b7" },
  { x: 392.4, y: 778.5, scale: 0.8, tone: "#34d399" },
  { x: 753.3, y: 652.5, scale: 1, tone: "#5eead4" },
  { x: 1116.7, y: 254.4, scale: 1, tone: "#6ee7b7" },
  { x: 1218.5, y: 188.2, scale: 0.9, tone: "#34d399" },
  { x: 1258.3, y: 179.7, scale: 0.85, tone: "#5eead4" },
  { x: 1274.6, y: 134.2, scale: 0.95, tone: "#6ee7b7" },
  { x: 1180.7, y: 122.4, scale: 0.85, tone: "#34d399" },
  { x: 872.1, y: 345.9, scale: 1, tone: "#5eead4" },
  { x: 765.3, y: 344.3, scale: 0.9, tone: "#6ee7b7" },
  { x: 536.5, y: 444.8, scale: 1, tone: "#34d399" },
  { x: 431.6, y: 513.2, scale: 0.9, tone: "#5eead4" },
  { x: 328.8, y: 573, scale: 0.95, tone: "#6ee7b7" },
  { x: 279.2, y: 596.2, scale: 0.85, tone: "#34d399" },
  { x: 247, y: 651.7, scale: 0.9, tone: "#5eead4" },
];

const reedPositions = [
  [278, 826],
  [283, 825],
  [290, 820],
  [302, 815],
  [313, 814],
  [324, 812],
];

export default function LochBackground({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="loch-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#eef2ff" />
          <stop offset="55%" stopColor="#f0fdfa" />
          <stop offset="100%" stopColor="#f7fee7" />
        </linearGradient>
        <linearGradient id="loch-water" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c7d2fe" />
          <stop offset="50%" stopColor="#a5b4fc" />
          <stop offset="100%" stopColor="#93c5fd" />
        </linearGradient>
      </defs>

      <rect width="1600" height="900" fill="url(#loch-sky)" />

      {/* far hills of the regional park */}
      <path
        d="M0 560 C 200 520 400 540 600 580 C 850 630 1050 600 1250 560 C 1400 535 1500 545 1600 560 L1600 900 L0 900 Z"
        fill="#d1fae5"
        opacity={0.8}
      />

      {/* Castle Semple Loch, traced from its real satellite/OSM outline */}
      <path d={`${LOCH_OUTER} ${LOCH_ISLAND_HOLE}`} fill="url(#loch-water)" fillRule="evenodd" />

      {/* light ripples within the loch */}
      <path
        d="M550 620 C 620 590 680 560 730 520"
        fill="none"
        stroke="#eef2ff"
        strokeWidth={3}
        strokeLinecap="round"
        opacity={0.45}
      />
      <path
        d="M900 400 C 970 360 1040 320 1120 270"
        fill="none"
        stroke="#eef2ff"
        strokeWidth={2.5}
        strokeLinecap="round"
        opacity={0.4}
      />

      {/* the loch's real island */}
      <path d={LOCH_ISLAND_HOLE} fill="#6ee7b7" opacity={0.95} />
      <TreeCluster x={1044} y={226} scale={0.5} tone="#34d399" />

      {/* foreground hills framing the water */}
      <path
        d="M1120 900 C1200 770 1340 730 1600 750 L1600 900 Z"
        fill="#a7f3d0"
        opacity={0.9}
      />
      <path
        d="M0 900 C130 790 270 770 430 810 C 530 835 570 875 610 900 Z"
        fill="#a7f3d0"
        opacity={0.85}
      />

      {/* woodland dotted along the real shoreline */}
      {shorelineTrees.map((tree) => (
        <TreeCluster key={`${tree.x}-${tree.y}`} {...tree} />
      ))}

      {/* reedy marsh at the south end, near the nature reserve */}
      {reedPositions.map(([x, y], i) => (
        <path
          key={i}
          d={`M${x} ${y} C ${x - 4} ${y - 22} ${x + 6} ${y - 40} ${x} ${y - 58}`}
          fill="none"
          stroke="#4d7c0f"
          strokeWidth={3}
          strokeLinecap="round"
          opacity={0.45}
        />
      ))}
    </svg>
  );
}
