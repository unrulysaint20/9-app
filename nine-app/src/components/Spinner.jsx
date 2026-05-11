/**
 * Spinner.jsx
 *
 * Minimal CSS-animated loading indicator.
 * Used both as a full-page loader and inline in buttons.
 */

/**
 * Full-page centred loading spinner.
 */
export function PageSpinner() {
  return (
    <div
      style={{
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'center',
        height:         '62vh',
      }}
    >
      <SpinnerRing size={22} />
    </div>
  );
}

/**
 * Inline spinner for use inside buttons.
 * @param {{ size?: number, color?: string }} props
 */
export function SpinnerRing({ size = 16, color = '#888' }) {
  return (
    <div
      style={{
        width:        size,
        height:       size,
        borderRadius: '50%',
        border:       `1.5px solid #2C2C2E`,
        borderTopColor: color,
        animation:    'spin 0.8s linear infinite',
        flexShrink:   0,
      }}
    />
  );
}
