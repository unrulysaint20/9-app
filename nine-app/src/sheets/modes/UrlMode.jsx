/**
 * UrlMode.jsx
 *
 * Saves a direct image or video URL.
 * Accepts URLs ending in common media extensions (.jpg .png .webp .mp4 .mov …).
 *
 * Flow: paste URL → Preview → Save
 */

import { useState }    from 'react';
import { Link2, X }    from 'lucide-react';

const IMAGE_EXT = /\.(jpg|jpeg|png|gif|webp|avif|svg)(\?.*)?$/i;
const VIDEO_EXT = /\.(mp4|mov|webm|m4v)(\?.*)?$/i;

/**
 * @param {{
 *   onSave: (item: object) => void,
 *   col:    string,
 * }} props
 */
export default function UrlMode({ onSave, col }) {
  const [url,     setUrl]     = useState('');
  const [preview, setPreview] = useState(null); // { type, src }
  const [error,   setError]   = useState('');

  const isImage = IMAGE_EXT.test(url);
  const isVideo = VIDEO_EXT.test(url);

  /* ── Load preview ── */
  const handlePreview = () => {
    setError('');
    const u = url.trim();
    if (!u) return;

    if (isImage || isVideo) {
      setPreview({ type: isImage ? 'image' : 'video', src: u });
    } else {
      setError(
        'Paste a direct media URL ending in .jpg, .png, .webp, .mp4, .mov, etc. ' +
        'For Pinterest or X page links, use the Link tab instead.'
      );
    }
  };

  /* ── Save ── */
  const handleSave = async () => {
    if (!preview) return;

    if (preview.type === 'video') {
      // Check duration via a hidden video element
      const vid = document.createElement('video');
      vid.preload = 'metadata';
      vid.src     = preview.src;

      await new Promise((resolve) => {
        vid.onloadedmetadata = resolve;
        vid.onerror          = resolve;
        setTimeout(resolve, 5000); // timeout fallback
      });

      if (vid.duration > 60) {
        setError('Videos must be 60 seconds or shorter.');
        return;
      }

      const ar =
        vid.videoHeight > 0 && vid.videoWidth > 0
          ? vid.videoHeight / vid.videoWidth
          : 1.5;

      onSave({
        type:     'video',
        src:      preview.src,
        duration: Math.round(vid.duration || 0),
        ar,
        col:      col || null,
      });
    } else {
      onSave({ type: 'image', src: preview.src, ar: null, col: col || null });
    }
  };

  /* ── Clear ── */
  const handleClear = () => {
    setUrl('');
    setPreview(null);
    setError('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {/* URL input block */}
      <div style={{ background: '#1C1C1E', borderRadius: 16, padding: '13px 14px' }}>
        <p style={labelStyle}>Direct media URL</p>

        {/* Input row */}
        <div style={rowStyle}>
          <Link2 size={14} color="#3A3A3C" />
          <input
            value={url}
            onChange={(e) => { setUrl(e.target.value); setPreview(null); setError(''); }}
            onKeyDown={(e) => e.key === 'Enter' && handlePreview()}
            placeholder="https://…/photo.jpg"
            style={inputStyle}
          />
          {url && (
            <button onClick={handleClear} style={clearBtnStyle} aria-label="Clear">
              <X size={13} />
            </button>
          )}
        </div>

        {/* Error */}
        {error && (
          <p style={{ fontSize: 12, color: '#FF6B6B', marginTop: 10, lineHeight: 1.55 }}>
            {error}
          </p>
        )}

        {/* Preview */}
        {preview && (
          <div style={{ marginTop: 12, borderRadius: 10, overflow: 'hidden', maxHeight: 220 }}>
            {preview.type === 'image' ? (
              <img
                src={preview.src}
                alt=""
                style={{ width: '100%', objectFit: 'cover', display: 'block' }}
                onError={() => {
                  setError("Couldn't load the image from this URL.");
                  setPreview(null);
                }}
              />
            ) : (
              <video src={preview.src} style={{ width: '100%' }} controls />
            )}
          </div>
        )}
      </div>

      {/* Action button */}
      {!preview ? (
        <button
          onClick={handlePreview}
          disabled={!url}
          className="tap"
          style={actionBtnStyle(!url)}
        >
          Preview
        </button>
      ) : (
        <button onClick={handleSave} className="tap" style={primaryBtnStyle}>
          Save to Board
        </button>
      )}
    </div>
  );
}

/* ── Shared micro-styles ─────────────────────────────────────────────────── */
const labelStyle = {
  fontSize:      10,
  color:         '#3A3A3C',
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  fontWeight:    700,
  marginBottom:  10,
};

const rowStyle = {
  background:  '#111',
  borderRadius: 10,
  padding:     '10px 13px',
  display:     'flex',
  alignItems:  'center',
  gap:         9,
};

const inputStyle = {
  flex:        1,
  fontSize:    14,
  background:  'transparent',
  color:       '#FAFAFA',
  border:      'none',
};

const clearBtnStyle = {
  background: 'none',
  border:     'none',
  padding:    0,
  color:      '#555',
  lineHeight: 0,
  cursor:     'pointer',
};

const actionBtnStyle = (disabled) => ({
  padding:        15,
  background:     disabled ? '#1A1A1A' : '#2C2C2E',
  border:         'none',
  borderRadius:   16,
  color:          disabled ? '#444' : '#FAFAFA',
  fontSize:       14,
  fontWeight:     500,
  display:        'flex',
  alignItems:     'center',
  justifyContent: 'center',
  gap:            8,
  cursor:         disabled ? 'default' : 'pointer',
});

const primaryBtnStyle = {
  padding:       16,
  background:    '#FAFAFA',
  color:         '#000',
  border:        'none',
  borderRadius:  18,
  fontSize:      16,
  fontWeight:    700,
  letterSpacing: '-0.3px',
};
