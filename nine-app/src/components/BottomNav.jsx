/**
 * BottomNav.jsx
 *
 * Fixed bottom navigation bar styled like a native iOS tab bar.
 * Uses iOS safe-area-inset-bottom so content isn't hidden by the home indicator.
 *
 * Tabs: Board | Collections | [Add] | Links | 9
 */

import { LayoutGrid, Folder, Plus, Link2 } from 'lucide-react';
import Logo from './Logo';

/**
 * @param {{
 *   tab:    'board' | 'collections',
 *   onTab:  (tab: string) => void,
 *   onAdd:  () => void,
 * }} props
 */
export default function BottomNav({ tab, onTab, onAdd }) {
  return (
    <nav
      style={{
        position:    'fixed',
        bottom:      0,
        left:        0,
        right:       0,
        /* Frosted glass — matches iOS control centre style */
        background:  'rgba(0, 0, 0, 0.88)',
        backdropFilter:         'blur(28px)',
        WebkitBackdropFilter:   'blur(28px)',
        borderTop:   '0.5px solid rgba(255,255,255,0.06)',
        /* Push content above iOS home indicator */
        paddingBottom: 'env(safe-area-inset-bottom, 20px)',
        display:     'flex',
        alignItems:  'center',
        justifyContent: 'space-around',
        height:      'calc(62px + env(safe-area-inset-bottom, 20px))',
        zIndex:      100,
      }}
    >
      {/* Board tab */}
      <NavButton
        label="Board"
        active={tab === 'board'}
        onClick={() => onTab('board')}
      >
        <LayoutGrid size={21} />
      </NavButton>

      {/* Collections tab */}
      <NavButton
        label="Collect"
        active={tab === 'collections'}
        onClick={() => onTab('collections')}
      >
        <Folder size={21} />
      </NavButton>

      {/* Centre add button — primary action */}
      <button
        onClick={onAdd}
        className="tap"
        aria-label="Add new item"
        style={{
          width:        48,
          height:       48,
          borderRadius: 16,
          background:   '#FAFAFA',
          border:       'none',
          display:      'flex',
          alignItems:   'center',
          justifyContent: 'center',
          /* Glow effect matching the white button */
          boxShadow:    '0 0 28px rgba(255,255,255,0.1), 0 4px 12px rgba(0,0,0,0.4)',
        }}
      >
        <Plus size={20} color="#000" strokeWidth={2.5} />
      </button>

      {/* Links tab — placeholder for future feature */}
      <NavButton label="Links" active={false} onClick={() => {}}>
        <Link2 size={21} />
      </NavButton>

      {/* 9 logo tab */}
      <NavButton label="9" active={false} onClick={() => {}}>
        <Logo size={18} />
      </NavButton>
    </nav>
  );
}

/* ── Internal NavButton ──────────────────────────────────────────────────── */

/**
 * @param {{
 *   children: React.ReactNode,
 *   label:    string,
 *   active:   boolean,
 *   onClick:  () => void,
 * }} props
 */
function NavButton({ children, label, active, onClick }) {
  return (
    <button
      className="nav-tap"
      onClick={onClick}
      aria-label={label}
      aria-current={active ? 'page' : undefined}
      style={{
        background:  'none',
        border:      'none',
        display:     'flex',
        flexDirection: 'column',
        alignItems:  'center',
        gap:         4,
        padding:     '4px 10px',
        /* Dim inactive tabs to match native iOS pattern */
        opacity:     active ? 1 : 0.28,
        color:       '#FAFAFA',
        minWidth:    44, // iOS minimum tap target
      }}
    >
      {children}
      <span
        style={{
          fontSize:      9,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          fontWeight:    600,
        }}
      >
        {label}
      </span>
    </button>
  );
}
