/**
 * Toast.jsx
 *
 * Minimal animated toast notification.
 * Appears above the bottom nav and auto-dismisses.
 * Controlled by parent state via the `message` prop.
 */

/**
 * @param {{ message: string|null }} props
 *   message — string to display; renders nothing when null/falsy
 */
export default function Toast({ message }) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        position:    'fixed',
        bottom:      'calc(96px + env(safe-area-inset-bottom, 20px))',
        left:        '50%',
        // Centred via transform — avoids calc(50% - knownWidth)
        background:  '#2C2C2E',
        color:       '#FAFAFA',
        padding:     '10px 20px',
        borderRadius: 24,
        fontSize:    13,
        fontWeight:  500,
        whiteSpace:  'nowrap',
        zIndex:      9999,
        border:      '0.5px solid rgba(255,255,255,0.08)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        animation:   'toastPop 2.8s ease forwards',
      }}
    >
      {message}
    </div>
  );
}
