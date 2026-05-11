/**
 * Logo.jsx
 *
 * The "9" brand mark with two devil horns above the numeral.
 * Horns are rendered as an inline SVG positioned absolutely above the digit.
 * The digit itself uses the native system font weight 800 — not an image —
 * so it inherits iOS SF Pro on Apple devices.
 */

/**
 * @param {{ size?: number }} props
 *   size — font-size in px (default 26). Horn dimensions scale proportionally.
 */
export default function Logo({ size = 26 }) {
  const hornW  = Math.round(size * 0.9);   // SVG viewport width
  const hornH  = Math.round(size * 0.48);  // SVG viewport height
  const topPad = Math.round(size * 0.44);  // space above numeral for horns

  return (
    <div
      style={{
        position: 'relative',
        display:  'inline-block',
        lineHeight: 1,
        paddingTop: topPad,
      }}
    >
      {/* ── Horns ── */}
      <svg
        aria-hidden="true"
        width={hornW}
        height={hornH}
        viewBox="0 0 22 12"
        style={{
          position:      'absolute',
          top:           0,
          left:          0,
          right:         0,
          margin:        '0 auto',
          overflow:      'visible',
          pointerEvents: 'none',
          display:       'block',
        }}
      >
        {/*
          Left horn  — base spans x 0–8, peak at (4, 0).
          Right horn — base spans x 13–22, peak at (17.5, 0).
          Cubic bezier curves give each horn a smooth, slightly aggressive taper.
        */}
        <path
          d="M 0 12 C 0 6 1 0 4 0 C 7 0 8 5.5 8 12 Z"
          fill="#FAFAFA"
        />
        <path
          d="M 13.5 12 C 13.5 5.5 14.5 0 17.5 0 C 20.5 0 21.5 6 22 12 Z"
          fill="#FAFAFA"
        />
      </svg>

      {/* ── Numeral ── */}
      <span
        style={{
          fontSize:      size,
          fontWeight:    800,
          letterSpacing: '-1.8px',
          lineHeight:    1,
          color:         '#FAFAFA',
          display:       'block',
        }}
      >
        9
      </span>
    </div>
  );
}
