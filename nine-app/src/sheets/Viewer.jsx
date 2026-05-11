/**
 * Viewer.jsx
 *
 * Full-screen viewer for any board item.
 *
 * - Images    → full-screen contain with pinch-zoom support (native browser)
 * - Videos    → native <video> controls with autoplay
 * - Links     → OG card with title, description, and "Open in [Source]" button
 * - Text      → large readable typography centred on black background
 *
 * A "Remove" button triggers a confirmation bottom sheet before deletion.
 */

import { useState }      from 'react';
import { X, Trash2, ExternalLink } from 'lucide-react';
import { detectSource }  from '../lib/utils';

/**
 * @param {{
 *   item:     object,
 *   onClose:  () => void,
 *   onDelete: (id: string) => void,
 * }} props
 */
export default function Viewer({ item, onClose, onDelete }) {
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <div
      className="overlay"
      style={{
        position:      'fixed',
        inset:          0,
        background:    '#000',
        zIndex:         300,
        display:       'flex',
        flexDirection: 'column',
      }}
    >
      {/* iOS safe area top */}
      <div style={{ height: 'env(safe-area-inset-top, 44px)' }} />

      {/* ── Top controls ── */}
      <div
        style={{
          display:        'flex',
          justifyContent: 'space-between',
          alignItems:     'center',
          padding:        '10px 16px',
          flexShrink:     0,
        }}
      >
        <button
          onClick={onClose}
          className="tap"
          aria-label="Close"
          style={{
            display:        'flex',
            alignItems:     'center',
            gap:             6,
            background:     'rgba(255,255,255,0.07)',
            border:         'none',
            borderRadius:    22,
            color:          '#FAFAFA',
            fontSize:        14,
            fontWeight:      500,
            padding:        '8px 16px',
            backdropFilter: 'blur(10px)',
          }}
        >
          <X size={13} />
          Close
        </button>

        {/* Collection label */}
        {item.col && (
          <span
            style={{
              fontSize:      10,
              color:         '#3A3A3C',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              fontWeight:    700,
            }}
          >
            {item.col}
          </span>
        )}

        <button
          onClick={() => setConfirmOpen(true)}
          className="tap"
          aria-label="Remove"
          style={{
            display:    'flex',
            alignItems: 'center',
            gap:         6,
            background: 'rgba(255, 60, 60, 0.1)',
            border:     'none',
            borderRadius: 22,
            color:      '#FF6B6B',
            fontSize:    14,
            fontWeight:  500,
            padding:    '8px 16px',
          }}
        >
          <Trash2 size={13} />
          Remove
        </button>
      </div>

      {/* ── Main content area ── */}
      <div
        style={{
          flex:           1,
          display:        'flex',
          alignItems:     'center',
          justifyContent: 'center',
          overflow:       'hidden',
          padding:        '8px 0',
        }}
      >
        {item.type === 'image' && <ImageView item={item} />}
        {item.type === 'video' && <VideoView item={item} />}
        {item.type === 'link'  && <LinkView  item={item} />}
        {item.type === 'text'  && <TextView  item={item} />}
      </div>

      {/* ── Open Source CTA — only for links ── */}
      {item.type === 'link' && (
        <div style={{ padding: '0 20px 12px', flexShrink: 0 }}>
          <button
            onClick={() => window.open(item.url, '_blank', 'noopener,noreferrer')}
            className="tap"
            style={{
              width:          '100%',
              padding:         15,
              background:     '#1C1C1E',
              border:         '0.5px solid rgba(255,255,255,0.1)',
              borderRadius:    16,
              color:          '#FAFAFA',
              fontSize:        14,
              fontWeight:      600,
              display:        'flex',
              alignItems:     'center',
              justifyContent: 'center',
              gap:             8,
            }}
          >
            <ExternalLink size={15} />
            Open in {detectSource(item.url || '')}
          </button>
        </div>
      )}

      {/* iOS safe area bottom */}
      <div style={{ height: 'calc(16px + env(safe-area-inset-bottom, 20px))', flexShrink: 0 }} />

      {/* ── Delete confirmation sheet ── */}
      {confirmOpen && (
        <ConfirmDelete
          onCancel={() => setConfirmOpen(false)}
          onConfirm={() => onDelete(item.id)}
        />
      )}
    </div>
  );
}

/* ── Content view variants ───────────────────────────────────────────────── */

function ImageView({ item }) {
  return (
    <img
      src={item.src}
      alt=""
      style={{
        maxWidth:   '100%',
        maxHeight:  '100%',
        objectFit:  'contain',
        borderRadius: 6,
      }}
    />
  );
}

function VideoView({ item }) {
  return (
    <video
      src={item.src}
      style={{ maxWidth: '100%', maxHeight: '100%', borderRadius: 6 }}
      controls
      autoPlay
      playsInline
    />
  );
}

function LinkView({ item }) {
  return (
    <div
      style={{
        width:         '100%',
        padding:       '0 20px',
        display:       'flex',
        flexDirection: 'column',
        gap:            16,
        maxWidth:       440,
      }}
    >
      {item.image && (
        <img
          src={item.image}
          alt=""
          style={{
            width:        '100%',
            borderRadius:  16,
            objectFit:    'cover',
            maxHeight:     280,
          }}
        />
      )}

      <div>
        {item.title && (
          <p
            style={{
              fontSize:      18,
              fontWeight:    700,
              color:         '#FAFAFA',
              lineHeight:    1.3,
              letterSpacing: '-0.4px',
              marginBottom:   8,
            }}
          >
            {item.title}
          </p>
        )}

        {item.description && (
          <p
            style={{
              fontSize:   13,
              color:      '#888',
              lineHeight: 1.65,
              marginBottom: 10,
            }}
          >
            {item.description}
          </p>
        )}

        <p style={{ fontSize: 12, color: '#3A3A3C', fontWeight: 600 }}>
          {detectSource(item.url || '')}
        </p>
      </div>
    </div>
  );
}

function TextView({ item }) {
  return (
    <div
      style={{
        width:    '100%',
        padding:  '32px 28px',
        maxWidth:  440,
      }}
    >
      <p
        style={{
          fontSize:      20,
          lineHeight:    1.72,
          color:         '#FAFAFA',
          letterSpacing: '-0.1px',
          fontWeight:    400,
        }}
      >
        {item.text}
      </p>
    </div>
  );
}

/* ── Confirm delete sheet ─────────────────────────────────────────────────── */

function ConfirmDelete({ onCancel, onConfirm }) {
  return (
    <>
      {/* Backdrop */}
      <div
        className="overlay"
        onClick={onCancel}
        style={{
          position:   'absolute',
          inset:       0,
          background: 'rgba(0,0,0,0.75)',
          zIndex:      10,
        }}
        aria-hidden="true"
      />

      {/* Sheet */}
      <div
        className="sheet"
        role="alertdialog"
        aria-modal="true"
        style={{
          position:      'absolute',
          bottom:         0,
          left:           0,
          right:          0,
          zIndex:         11,
          background:    '#1C1C1E',
          borderRadius:  '22px 22px 0 0',
          padding:       '28px 20px',
          paddingBottom: 'calc(28px + env(safe-area-inset-bottom, 20px))',
        }}
      >
        {/* Handle */}
        <div
          style={{
            width:        40,
            height:        4,
            borderRadius:  2,
            background:   'rgba(255,255,255,0.1)',
            margin:       '0 auto 22px',
          }}
        />

        <p
          style={{
            fontSize:   17,
            fontWeight: 700,
            textAlign:  'center',
            marginBottom: 6,
            color:      '#FAFAFA',
          }}
        >
          Remove from board?
        </p>

        <p
          style={{
            fontSize:   13,
            color:      '#3A3A3C',
            textAlign:  'center',
            marginBottom: 26,
            lineHeight: 1.6,
          }}
        >
          This piece will be permanently removed.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <button
            onClick={onCancel}
            className="tap"
            style={{
              padding:      15,
              background:   '#2C2C2E',
              border:       'none',
              borderRadius:  16,
              color:        '#FAFAFA',
              fontSize:      15,
            }}
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="tap"
            style={{
              padding:      15,
              background:   '#FF3B30',
              border:       'none',
              borderRadius:  16,
              color:        '#fff',
              fontSize:      15,
              fontWeight:    700,
            }}
          >
            Remove
          </button>
        </div>
      </div>
    </>
  );
}
