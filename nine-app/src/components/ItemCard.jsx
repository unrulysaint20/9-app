/**
 * ItemCard.jsx
 *
 * Renders the correct card variant based on item.type:
 *   "image" → full-bleed photo
 *   "video" → thumbnail with play button overlay
 *   "link"  → OG image + source badge + external-link arrow
 *   "text"  → dark card with the text content
 *
 * All cards share the same tap feedback and entrance animation.
 */

import { Play, Link2, ExternalLink } from 'lucide-react';
import { detectSource }              from '../lib/utils';

/**
 * @param {{
 *   item:  object,
 *   onTap: (item: object) => void,
 *   delay: number,   // animation stagger delay in seconds
 * }} props
 */
export default function ItemCard({ item, onTap, delay }) {
  return (
    <div
      className="tap card-in"
      onClick={() => onTap(item)}
      style={{
        animationDelay: `${delay}s`,
        borderRadius:   7,
        overflow:       'hidden',
        cursor:         'pointer',
        position:       'relative',
        background:     '#0D0D0D',
        /* Aspect ratio drives card height in the masonry column */
        aspectRatio:    `1 / ${item.ar || 1.28}`,
      }}
    >
      {item.type === 'image' && <ImageInner item={item} />}
      {item.type === 'video' && <VideoInner item={item} />}
      {item.type === 'link'  && <LinkInner  item={item} />}
      {item.type === 'text'  && <TextInner  item={item} />}

      {/* Collection badge — shown on all visual types */}
      {item.col && item.type !== 'text' && <ColBadge label={item.col} />}
    </div>
  );
}

/* ── Image ───────────────────────────────────────────────────────────────── */
function ImageInner({ item }) {
  return (
    <img
      src={item.src}
      alt=""
      loading="lazy"
      style={{
        width:      '100%',
        height:     '100%',
        objectFit:  'cover',
        display:    'block',
      }}
    />
  );
}

/* ── Video ───────────────────────────────────────────────────────────────── */
function VideoInner({ item }) {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', background: '#111' }}>
      {/* Poster frame — video element without controls */}
      <video
        src={item.src}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        muted
        playsInline
      />

      {/* Play overlay */}
      <div
        style={{
          position:       'absolute',
          inset:          0,
          display:        'flex',
          alignItems:     'center',
          justifyContent: 'center',
          background:     'rgba(0,0,0,0.22)',
        }}
      >
        <div
          style={{
            width:          36,
            height:         36,
            borderRadius:   '50%',
            background:     'rgba(0,0,0,0.55)',
            backdropFilter: 'blur(6px)',
            display:        'flex',
            alignItems:     'center',
            justifyContent: 'center',
          }}
        >
          <Play size={12} color="#fff" fill="#fff" />
        </div>
      </div>

      {/* Duration badge */}
      {item.duration && (
        <span
          style={{
            position:       'absolute',
            bottom:         7,
            right:          7,
            fontSize:       10,
            color:          '#fff',
            background:     'rgba(0,0,0,0.62)',
            borderRadius:   5,
            padding:        '2px 6px',
            backdropFilter: 'blur(4px)',
            fontWeight:     600,
          }}
        >
          {item.duration}s
        </span>
      )}
    </div>
  );
}

/* ── Link ────────────────────────────────────────────────────────────────── */
function LinkInner({ item }) {
  const source = detectSource(item.url || '');

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', background: '#111' }}>
      {/* OG image or fallback icon */}
      {item.image ? (
        <img
          src={item.image}
          alt=""
          loading="lazy"
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      ) : (
        <div
          style={{
            width:          '100%',
            height:         '100%',
            display:        'flex',
            alignItems:     'center',
            justifyContent: 'center',
          }}
        >
          <Link2 size={22} color="#2C2C2E" />
        </div>
      )}

      {/* Source name badge — bottom-left */}
      <div
        style={{
          position:       'absolute',
          bottom:         7,
          left:           7,
          fontSize:       9,
          letterSpacing:  '0.1em',
          textTransform:  'uppercase',
          color:          'rgba(255,255,255,0.82)',
          background:     'rgba(0,0,0,0.62)',
          borderRadius:   4,
          padding:        '2px 6px',
          backdropFilter: 'blur(6px)',
          fontWeight:     700,
        }}
      >
        {source}
      </div>

      {/* External link arrow — top-right */}
      <div
        style={{
          position:       'absolute',
          top:            7,
          right:          7,
          width:          22,
          height:         22,
          borderRadius:   6,
          background:     'rgba(0,0,0,0.55)',
          backdropFilter: 'blur(6px)',
          display:        'flex',
          alignItems:     'center',
          justifyContent: 'center',
        }}
      >
        <ExternalLink size={10} color="#FAFAFA" />
      </div>
    </div>
  );
}

/* ── Text ────────────────────────────────────────────────────────────────── */
function TextInner({ item }) {
  return (
    <div
      style={{
        width:           '100%',
        height:          '100%',
        background:      '#0F0F0F',
        border:          '0.5px solid rgba(255,255,255,0.06)',
        padding:         '13px 12px',
        display:         'flex',
        flexDirection:   'column',
        justifyContent:  'space-between',
        overflow:        'hidden',
      }}
    >
      <p
        style={{
          fontSize:              12.5,
          lineHeight:            1.58,
          color:                 '#DADADA',
          overflow:              'hidden',
          display:               '-webkit-box',
          WebkitLineClamp:       7,
          WebkitBoxOrient:       'vertical',
        }}
      >
        {item.text}
      </p>

      {item.col && (
        <span
          style={{
            fontSize:      9,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color:         '#3A3A3C',
            fontWeight:    600,
            marginTop:     8,
            display:       'block',
          }}
        >
          {item.col}
        </span>
      )}
    </div>
  );
}

/* ── Collection badge ────────────────────────────────────────────────────── */
function ColBadge({ label }) {
  return (
    <div
      style={{
        position:       'absolute',
        top:            7,
        left:           7,
        fontSize:       9,
        letterSpacing:  '0.12em',
        textTransform:  'uppercase',
        color:          'rgba(255,255,255,0.82)',
        background:     'rgba(0,0,0,0.56)',
        borderRadius:   4,
        padding:        '2px 7px',
        backdropFilter: 'blur(6px)',
        fontWeight:     600,
      }}
    >
      {label}
    </div>
  );
}
