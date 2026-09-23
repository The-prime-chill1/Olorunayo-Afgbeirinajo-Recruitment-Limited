export default function Seal({ size = 220, spin = true }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      className={spin ? "seal-spin" : ""}
      aria-hidden="true"
    >
      <circle cx="100" cy="100" r="98" fill="none" stroke="#c9a24b" strokeWidth="0.75" opacity="0.55" />
      <circle cx="100" cy="100" r="82" fill="none" stroke="#c9a24b" strokeWidth="0.5" opacity="0.4" />
      <path
        id="sealCirclePath"
        d="M 100,18 A 82,82 0 1 1 99.9,18"
        fill="none"
      />
      <text fontSize="9.5" letterSpacing="4" fill="#e4c77a" fontFamily="Inter, sans-serif" fontWeight="600">
        <textPath href="#sealCirclePath" startOffset="2%">
          OLORUNAYO AFIGBEIRINAJO RECRUITMENT · GLOBAL OPPORTUNITIES ·
        </textPath>
      </text>
      <g stroke="#c9a24b" strokeWidth="1" opacity="0.8" fill="none">
        <path d="M60 130 C 55 100, 65 70, 85 55" />
        <path d="M140 130 C 145 100, 135 70, 115 55" />
      </g>
      <path d="M78 62 L84 50 L92 58 L100 46 L108 58 L116 50 L122 62 L100 68 Z" fill="#c9a24b" opacity="0.9" />
      <circle cx="100" cy="112" r="20" fill="none" stroke="#c9a24b" strokeWidth="1" />
      <path d="M92 112 L98 118 L110 104" stroke="#c9a24b" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
