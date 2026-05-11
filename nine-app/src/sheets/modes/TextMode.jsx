/**
 * TextMode.jsx
 *
 * Lets the user type or paste a quote, note, or idea and save it as a
 * text card on the board.  Text cards render as dark tiles with the text
 * content visible directly on the masonry grid.
 */

import { useState } from 'react';

const MAX_LENGTH = 500;

/**
 * @param {{
 *   onSave: (item: object) => void,
 *   col:    string,
 * }} props
 */
export default function TextMode({ onSave, col }) {
  const [text, setText] = useState('');

  const isNearLimit  = text.length > MAX_LENGTH * 0.88;
  const hasContent   = text.trim().length > 0;

  const handleSave = () => {
    const t = text.trim();
    if (!t) return;
    onSave({ type: 'text', text: t, col: col || null });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {/* Text input block */}
      <div style={{ background: '#1C1C1E', borderRadius: 16, padding: '13px 14px' }}>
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
          Quote or note
        </p>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value.slice(0, MAX_LENGTH))}
          placeholder="Type or paste a quote, idea, or creative note…"
          rows={5}
          style={{
            width:        '100%',
            background:   '#111',
            border:       'none',
            borderRadius: 10,
            padding:      '12px 13px',
            fontSize:     14,
            lineHeight:   1.62,
            color:        '#FAFAFA',
            display:      'block',
          }}
        />

        {/* Character counter */}
        <p
          style={{
            fontSize:   11,
            color:      isNearLimit ? '#FF6B6B' : '#3A3A3C',
            textAlign:  'right',
            marginTop:  6,
            transition: 'color 0.2s',
          }}
        >
          {text.length} / {MAX_LENGTH}
        </p>
      </div>

      {/* Preview of how the card will look */}
      {hasContent && (
        <div
          style={{
            background:   '#0F0F0F',
            border:       '0.5px solid rgba(255,255,255,0.06)',
            borderRadius: 10,
            padding:      '12px 14px',
          }}
        >
          <p
            style={{
              fontSize:   11,
              color:      '#3A3A3C',
              marginBottom: 6,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              fontWeight: 600,
            }}
          >
            Card preview
          </p>
          <p
            style={{
              fontSize:   13,
              color:      '#DADADA',
              lineHeight: 1.58,
              overflow:   'hidden',
              display:    '-webkit-box',
              WebkitLineClamp:    5,
              WebkitBoxOrient:    'vertical',
            }}
          >
            {text}
          </p>
        </div>
      )}

      {/* Save button */}
      <button
        onClick={handleSave}
        disabled={!hasContent}
        className="tap"
        style={{
          padding:       16,
          background:    hasContent ? '#FAFAFA' : '#1A1A1A',
          color:         hasContent ? '#000'    : '#444',
          border:        'none',
          borderRadius:  18,
          fontSize:      16,
          fontWeight:    700,
          letterSpacing: '-0.3px',
          cursor:        hasContent ? 'pointer' : 'default',
          transition:    'background 0.2s, color 0.2s',
        }}
      >
        Save Text
      </button>
    </div>
  );
}
