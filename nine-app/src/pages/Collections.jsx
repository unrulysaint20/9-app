/**
 * Collections.jsx
 *
 * Groups board items by their `col` tag into labelled sections.
 * Each section shows a 3-column grid of up to 9 thumbnails.
 *
 * Items without a collection tag are grouped under "Unsorted".
 */

import { Link2 } from 'lucide-react';

/**
 * @param {{
 *   items:       object[],
 *   collections: string[],
 *   onTap:       (item: object) => void,
 * }} props
 */
export default function Collections({ items, collections, onTap }) {
  /* ── Build groups ── */
  const groups = collections.map((name) => ({
    name,
    items: items.filter((x) => x.col === name),
  }));

  // Items with no collection tag
  const unsorted = items.filter((x) => !x.col);
  if (unsorted.length > 0) {
    groups.push({ name: 'Unsorted', items: unsorted });
  }

  /* ── Empty state ── */
  if (groups.length === 0) {
    return (
      <div
        style={{
          display:        'flex',
          flexDirection:  'column',
          alignItems:     'center',
          justifyContent: 'center',
          height:         '60vh',
          gap:            8,
        }}
      >
        <span style={{ color: '#3A3A3C', fontSize: 13 }}>No collections yet</span>
        <span style={{ color: '#2C2C2E', fontSize: 11 }}>
          Tag items with a collection when saving
        </span>
      </div>
    );
  }

  return (
    <div
      style={{
        padding:       '16px 16px 0',
        display:       'flex',
        flexDirection: 'column',
        gap:           28,
      }}
    >
      {groups.map((group) => (
        <CollectionSection
          key={group.name}
          group={group}
          onTap={onTap}
        />
      ))}
    </div>
  );
}

/* ── Section ─────────────────────────────────────────────────────────────── */

function CollectionSection({ group, onTap }) {
  return (
    <section>
      {/* Header */}
      <div
        style={{
          display:        'flex',
          justifyContent: 'space-between',
          alignItems:     'baseline',
          marginBottom:   10,
        }}
      >
        <span
          style={{
            fontSize:      14,
            fontWeight:    600,
            letterSpacing: '-0.3px',
            color:         '#FAFAFA',
          }}
        >
          {group.name}
        </span>
        <span style={{ fontSize: 12, color: '#3A3A3C' }}>
          {group.items.length}
        </span>
      </div>

      {/* 3-column thumbnail grid — shows max 9 items */}
      <div
        style={{
          display:             'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap:                 2,
        }}
      >
        {group.items.slice(0, 9).map((item) => (
          <Thumbnail key={item.id} item={item} onTap={onTap} />
        ))}
      </div>
    </section>
  );
}

/* ── Thumbnail ───────────────────────────────────────────────────────────── */

function Thumbnail({ item, onTap }) {
  return (
    <div
      className="tap"
      onClick={() => onTap(item)}
      style={{
        aspectRatio: '1',
        borderRadius: 5,
        overflow:    'hidden',
        background:  '#0D0D0D',
        cursor:      'pointer',
      }}
    >
      {item.type === 'image' && (
        <img
          src={item.src}
          alt=""
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      )}

      {item.type === 'video' && (
        <video
          src={item.src}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          muted
          playsInline
        />
      )}

      {item.type === 'link' && (
        item.image ? (
          <img
            src={item.image}
            alt=""
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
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
            <Link2 size={18} color="#333" />
          </div>
        )
      )}

      {item.type === 'text' && (
        <div
          style={{
            width:      '100%',
            height:     '100%',
            background: '#111',
            padding:    8,
            display:    'flex',
            alignItems: 'flex-start',
          }}
        >
          <p
            style={{
              fontSize:          10,
              color:             '#777',
              lineHeight:        1.5,
              overflow:          'hidden',
              display:           '-webkit-box',
              WebkitLineClamp:   4,
              WebkitBoxOrient:   'vertical',
            }}
          >
            {item.text}
          </p>
        </div>
      )}
    </div>
  );
}
