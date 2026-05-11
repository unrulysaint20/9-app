/**
 * AddSheet.jsx
 *
 * Bottom sheet overlay for adding new items to the board.
 *
 * Contains four mode tabs:
 *   Upload — pick from gallery / camera
 *   URL    — direct image or video URL
 *   Link   — any page URL with OG preview (Pinterest, X, Behance, etc.)
 *   Text   — typed / pasted quote or note
 *
 * A shared Collection input sits above all mode panels so the user can
 * optionally tag the item before saving.
 */

import { useState }    from 'react';
import { X, Folder, Upload, Link2, ExternalLink, Type } from 'lucide-react';

import UploadMode from './modes/UploadMode';
import UrlMode    from './modes/UrlMode';
import LinkMode   from './modes/LinkMode';
import TextMode   from './modes/TextMode';

/* ── Mode definitions ───────────────────────────────────────────────────── */
const MODES = [
  { key: 'upload', label: 'Upload', Icon: Upload      },
  { key: 'url',    label: 'URL',    Icon: Link2        },
  { key: 'link',   label: 'Link',   Icon: ExternalLink },
  { key: 'text',   label: 'Text',   Icon: Type         },
];

/**
 * @param {{
 *   onClose:      () => void,
 *   onSave:       (item: object) => void,
 *   collections:  string[],
 *   showToast:    (msg: string) => void,
 * }} props
 */
export default function AddSheet({ onClose, onSave, collections, showToast }) {
  const [mode, setMode] = useState('upload');
  const [col,  setCol]  = useState('');

  return (
    <>
      {/* Backdrop — tap to dismiss */}
      <div
        className="overlay"
        onClick={onClose}
        style={{
          position:   'fixed',
          inset:       0,
          background: 'rgba(0, 0, 0, 0.74)',
          zIndex:      200,
        }}
        aria-hidden="true"
      />

      {/* Sheet */}
      <div
        className="sheet"
        role="dialog"
        aria-modal="true"
        aria-label="Add to 9"
        style={{
          position:      'fixed',
          bottom:         0,
          left:           0,
          right:          0,
          zIndex:         201,
          background:    '#161618',
          borderRadius:  '24px 24px 0 0',
          paddingBottom: 'calc(24px + env(safe-area-inset-bottom, 20px))',
          maxHeight:     '92svh',
          overflowY:     'auto',
        }}
      >
        {/* Drag handle */}
        <div
          style={{
            width:        40,
            height:        4,
            borderRadius:  2,
            background:   'rgba(255,255,255,0.1)',
            margin:       '12px auto 18px',
          }}
        />

        <div style={{ padding: '0 20px' }}>
          {/* ── Header ── */}
          <div
            style={{
              display:         'flex',
              justifyContent:  'space-between',
              alignItems:      'flex-start',
              marginBottom:    20,
            }}
          >
            <div>
              <h2
                style={{
                  fontSize:      19,
                  fontWeight:    700,
                  letterSpacing: '-0.6px',
                  color:         '#FAFAFA',
                }}
              >
                Add to 9
              </h2>
              <p style={{ fontSize: 12, color: '#3A3A3C', marginTop: 3 }}>
                Save inspiration from anywhere
              </p>
            </div>

            <button
              onClick={onClose}
              aria-label="Close"
              style={{
                width:          30,
                height:         30,
                borderRadius:   '50%',
                background:     '#2C2C2E',
                border:         'none',
                display:        'flex',
                alignItems:     'center',
                justifyContent: 'center',
                flexShrink:     0,
              }}
            >
              <X size={13} color="#888" />
            </button>
          </div>

          {/* ── Mode tabs ── */}
          <div
            style={{
              display:             'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap:                  6,
              marginBottom:        16,
            }}
          >
            {MODES.map(({ key, label, Icon }) => (
              <button
                key={key}
                onClick={() => setMode(key)}
                className="tap"
                style={{
                  padding:        '10px 4px',
                  borderRadius:    12,
                  border:         '0.5px solid',
                  borderColor:     mode === key
                                    ? 'rgba(255,255,255,0.18)'
                                    : 'rgba(255,255,255,0.05)',
                  background:      mode === key ? '#2C2C2E' : '#1C1C1E',
                  color:           mode === key ? '#FAFAFA'  : '#555',
                  display:        'flex',
                  flexDirection:  'column',
                  alignItems:     'center',
                  gap:             5,
                  fontSize:        10,
                  fontWeight:      600,
                  letterSpacing:  '0.06em',
                  textTransform:  'uppercase',
                  transition:     'background 0.15s, color 0.15s',
                }}
              >
                <Icon size={15} />
                {label}
              </button>
            ))}
          </div>

          {/* ── Collection tag (shared across all modes) ── */}
          <CollectionInput
            col={col}
            setCol={setCol}
            collections={collections}
          />

          {/* ── Mode panel ── */}
          <div style={{ marginTop: 14 }}>
            {mode === 'upload' && (
              <UploadMode onSave={onSave} col={col} showToast={showToast} />
            )}
            {mode === 'url' && (
              <UrlMode onSave={onSave} col={col} />
            )}
            {mode === 'link' && (
              <LinkMode onSave={onSave} col={col} />
            )}
            {mode === 'text' && (
              <TextMode onSave={onSave} col={col} />
            )}
          </div>

          {/* Footer hint */}
          <p
            style={{
              fontSize:   11,
              color:      '#2C2C2E',
              textAlign:  'center',
              marginTop:  18,
              lineHeight: 1.8,
              paddingBottom: 4,
            }}
          >
            Pinterest · X · Behance · Dribbble · Unsplash
            <br />
            Use <strong style={{ color: '#3A3A3C' }}>Link</strong> tab to save any URL with a preview
          </p>
        </div>
      </div>
    </>
  );
}

/* ── CollectionInput ─────────────────────────────────────────────────────── */

/**
 * Shared collection tag input used across all add modes.
 *
 * @param {{
 *   col:         string,
 *   setCol:      (v: string) => void,
 *   collections: string[],
 * }} props
 */
function CollectionInput({ col, setCol, collections }) {
  return (
    <div
      style={{
        background:    '#1C1C1E',
        borderRadius:   16,
        padding:       '13px 14px',
        marginBottom:   0,
      }}
    >
      <p
        style={{
          fontSize:      10,
          color:         '#3A3A3C',
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          fontWeight:    700,
          marginBottom:  10,
        }}
      >
        Collection
      </p>

      {/* Input */}
      <div
        style={{
          background:   '#111',
          borderRadius:  10,
          padding:      '10px 13px',
          display:      'flex',
          alignItems:   'center',
          gap:           9,
        }}
      >
        <Folder size={14} color="#3A3A3C" />
        <input
          id="col-input"
          value={col}
          onChange={(e) => setCol(e.target.value)}
          placeholder="Typography · Branding · Color…"
          list="col-datalist"
          style={{
            flex:       1,
            fontSize:   14,
            background: 'transparent',
            color:      '#FAFAFA',
            border:     'none',
          }}
        />
      </div>

      {/* Datalist for browser autocomplete */}
      {collections.length > 0 && (
        <datalist id="col-datalist">
          {collections.map((c) => <option key={c} value={c} />)}
        </datalist>
      )}

      {/* Quick-tap existing collection chips */}
      {collections.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
          {collections.map((c) => (
            <button
              key={c}
              onClick={() => setCol(col === c ? '' : c)}
              className="tap"
              style={{
                padding:      '5px 12px',
                borderRadius:  20,
                background:    col === c ? '#FAFAFA' : '#2C2C2E',
                color:         col === c ? '#000'    : '#888',
                border:        'none',
                fontSize:      12,
                fontWeight:    500,
                transition:   'background 0.15s, color 0.15s',
              }}
            >
              {c}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
