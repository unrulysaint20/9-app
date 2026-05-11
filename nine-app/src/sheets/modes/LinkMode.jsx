/**
 * LinkMode.jsx
 *
 * Saves any URL (Pinterest pin, X post, Behance project, Dribbble shot, etc.)
 * with a rich link preview card fetched from the Microlink API.
 *
 * Flow: paste URL → Load Preview (fetches OG data) → Save Link
 *
 * The saved item stores the preview image, title, description, and the
 * original URL so the user can tap "Open in [Source]" later.
 */

import { useState }          from 'react';
import { ExternalLink, X }   from 'lucide-react';
import { SpinnerRing }       from '../../components/Spinner';
import { fetchLinkPreview, detectSource } from '../../lib/utils';

/**
 * @param {{
 *   onSave: (item: object) => void,
 *   col:    string,
 * }} props
 */
export default function LinkMode({ onSave, col }) {
  const [url,   setUrl]   = useState('');
  const [data,  setData]  = useState(null); // preview data from Microlink
  const [error, setError] = useState('');
  const [busy,  setBusy]  = useState(false);

  /* ── Fetch OG preview ── */
  const handleLoad = async () => {
    const u = url.trim();
    if (!u) return;

    setBusy(true);
    setError('');
    setData(null);

    try {
      const preview = await fetchLinkPreview(u);
      setData(preview);
    } catch {
      // Graceful fallback — save as a plain bookmark without a preview image
      setData({ title: detectSource(u), description: '', image: null, url: u });
      setError('No rich preview available — saving as a bookmark link.');
    } finally {
      setBusy(false);
    }
  };

  /* ── Save link item ── */
  const handleSave = () => {
    if (!data) return;

    onSave({
      type:        'link',
      url:         data.url || url,
      title:       data.title,
      description: data.description,
      image:       data.image,
      ar:          data.image ? 1.22 : 1,
      col:         col || null,
    });
  };

  /* ── Clear ── */
  const handleClear = () => {
    setUrl('');
    setData(null);
    setError('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {/* URL input block */}
      <div style={{ background: '#1C1C1E', borderRadius: 16, padding: '13px 14px' }}>
        <p style={labelStyle}>Pinterest, X or any page URL</p>

        {/* Input row */}
        <div style={rowStyle}>
          <ExternalLink size={14} color="#3A3A3C" />
          <input
            value={url}
            onChange={(e) => { setUrl(e.target.value); setData(null); setError(''); }}
            onKeyDown={(e) => e.key === 'Enter' && handleLoad()}
            placeholder="pinterest.com/pin/… or x.com/…"
            style={inputStyle}
          />
          {url && (
            <button onClick={handleClear} style={clearBtnStyle} aria-label="Clear">
              <X size={13} />
            </button>
          )}
        </div>

        {/* Preview card */}
        {data && (
          <div
            style={{
              marginTop:    12,
              borderRadius: 10,
              overflow:     'hidden',
              background:   '#111',
            }}
          >
            {/* OG image */}
            {data.image && (
              <img
                src={data.image}
                alt=""
                style={{
                  width:      '100%',
                  maxHeight:  180,
                  objectFit:  'cover',
                  display:    'block',
                }}
              />
            )}

            {/* Text metadata */}
            <div style={{ padding: '10px 12px' }}>
              {data.title && (
                <p
                  style={{
                    fontSize:           13,
                    fontWeight:         600,
                    color:              '#FAFAFA',
                    marginBottom:       4,
                    overflow:           'hidden',
                    display:            '-webkit-box',
                    WebkitLineClamp:    2,
                    WebkitBoxOrient:    'vertical',
                    lineHeight:         1.4,
                  }}
                >
                  {data.title}
                </p>
              )}
              {data.description && (
                <p
                  style={{
                    fontSize:           11,
                    color:              '#666',
                    marginBottom:       6,
                    overflow:           'hidden',
                    display:            '-webkit-box',
                    WebkitLineClamp:    2,
                    WebkitBoxOrient:    'vertical',
                    lineHeight:         1.5,
                  }}
                >
                  {data.description}
                </p>
              )}
              <p style={{ fontSize: 11, color: '#444', fontWeight: 600 }}>
                {detectSource(url)}
              </p>
            </div>
          </div>
        )}

        {/* Error / info message */}
        {error && (
          <p style={{ fontSize: 11, color: '#888', marginTop: 10, lineHeight: 1.55 }}>
            {error}
          </p>
        )}
      </div>

      {/* Action button */}
      {!data ? (
        <button
          onClick={handleLoad}
          disabled={!url || busy}
          className="tap"
          style={{
            padding:        15,
            background:     !url || busy ? '#1A1A1A' : '#2C2C2E',
            border:         'none',
            borderRadius:   16,
            color:          !url || busy ? '#444' : '#FAFAFA',
            fontSize:       14,
            fontWeight:     500,
            display:        'flex',
            alignItems:     'center',
            justifyContent: 'center',
            gap:            8,
          }}
        >
          {busy ? (
            <>
              <SpinnerRing size={14} />
              Loading preview…
            </>
          ) : (
            'Load Preview'
          )}
        </button>
      ) : (
        <button onClick={handleSave} className="tap" style={primaryBtnStyle}>
          Save Link
        </button>
      )}
    </div>
  );
}

/* ── Micro-styles ─────────────────────────────────────────────────────────── */
const labelStyle = {
  fontSize:      10,
  color:         '#3A3A3C',
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  fontWeight:    700,
  marginBottom:  10,
};

const rowStyle = {
  background:   '#111',
  borderRadius:  10,
  padding:      '10px 13px',
  display:      'flex',
  alignItems:   'center',
  gap:           9,
};

const inputStyle = {
  flex:       1,
  fontSize:   14,
  background: 'transparent',
  color:      '#FAFAFA',
  border:     'none',
};

const clearBtnStyle = {
  background: 'none',
  border:     'none',
  padding:     0,
  color:      '#555',
  lineHeight:  0,
  cursor:     'pointer',
};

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
