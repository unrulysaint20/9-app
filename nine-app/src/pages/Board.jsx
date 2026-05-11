/**
 * Board.jsx
 *
 * Main inspiration board — a 2-column masonry-style grid.
 *
 * Items are split into left/right columns by index parity so that each
 * column can have a different total height, creating the Pinterest-style
 * staggered look.  Each column is a flex container with column direction.
 *
 * Cards use CSS aspect-ratio (stored on the item) so they render at the
 * exact proportions of the original media.
 */

import ItemCard from '../components/ItemCard';

/**
 * @param {{
 *   items: object[],
 *   onTap: (item: object) => void,
 * }} props
 */
export default function Board({ items, onTap }) {
  /* ── Empty state ── */
  if (items.length === 0) {
    return (
      <div
        style={{
          display:        'flex',
          flexDirection:  'column',
          alignItems:     'center',
          justifyContent: 'center',
          height:         '68vh',
          gap:            16,
          userSelect:     'none',
        }}
      >
        {/* Large ghosted watermark */}
        <span
          style={{
            fontSize:      72,
            fontWeight:    800,
            letterSpacing: '-6px',
            color:         '#1A1A1A',
            lineHeight:    1,
          }}
        >
          9
        </span>

        <p
          style={{
            color:      '#3A3A3C',
            fontSize:   13,
            textAlign:  'center',
            lineHeight: 1.7,
          }}
        >
          Your board is empty.
          <br />
          Tap + to save inspiration.
        </p>
      </div>
    );
  }

  /* ── Split items into left / right columns ── */
  const leftItems  = items.filter((_, i) => i % 2 === 0);
  const rightItems = items.filter((_, i) => i % 2 !== 0);

  return (
    <div
      style={{
        display:             'grid',
        gridTemplateColumns: '1fr 1fr',
        gap:                 2,
        padding:             '6px 2px 0',
      }}
    >
      <MasonColumn items={leftItems}  onTap={onTap} delayOffset={0}    />
      <MasonColumn items={rightItems} onTap={onTap} delayOffset={0.05} />
    </div>
  );
}

/* ── Masonry column ──────────────────────────────────────────────────────── */

/**
 * @param {{
 *   items:       object[],
 *   onTap:       (item: object) => void,
 *   delayOffset: number,
 * }} props
 */
function MasonColumn({ items, onTap, delayOffset }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      {items.map((item, index) => (
        <ItemCard
          key={item.id}
          item={item}
          onTap={onTap}
          delay={delayOffset + index * 0.07}
        />
      ))}
    </div>
  );
}
