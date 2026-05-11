/**
 * App.jsx
 *
 * Root application component.  Owns all global state:
 *   - items       → the board's content (loaded from / persisted to localStorage)
 *   - tab         → which page is active: "board" | "collections"
 *   - addOpen     → controls the AddSheet overlay
 *   - viewing     → the item currently open in the Viewer (null = none)
 *   - toast       → short feedback message shown above the nav bar
 *
 * All child components receive only the slice of state they need, keeping
 * re-renders minimal.
 */

import { useState, useEffect, useCallback } from 'react';

import Logo          from './components/Logo';
import BottomNav     from './components/BottomNav';
import Toast         from './components/Toast';
import { PageSpinner } from './components/Spinner';
import Board         from './pages/Board';
import Collections   from './pages/Collections';
import AddSheet      from './sheets/AddSheet';
import Viewer        from './sheets/Viewer';

import { loadItems, saveItems, generateId } from './lib/storage';

/** Duration (ms) a toast message stays visible */
const TOAST_DURATION = 2800;

export default function App() {
  /* ── State ── */
  const [items,    setItems]    = useState([]);
  const [tab,      setTab]      = useState('board');
  const [addOpen,  setAddOpen]  = useState(false);
  const [viewing,  setViewing]  = useState(null);
  const [toast,    setToast]    = useState(null);
  const [ready,    setReady]    = useState(false);

  /* ── Load persisted data on mount ── */
  useEffect(() => {
    const stored = loadItems();
    setItems(stored);
    setReady(true);
  }, []);

  /* ── Toast helper ── */
  const showToast = useCallback((message) => {
    setToast(message);
    setTimeout(() => setToast(null), TOAST_DURATION);
  }, []);

  /* ── Add a new item ── */
  const handleSave = useCallback(
    async (item) => {
      const entry = {
        ...item,
        id: generateId(),
        at: Date.now(),
      };

      const next = [entry, ...items]; // prepend so newest appears first

      setItems(next);

      try {
        saveItems(next);
      } catch (err) {
        showToast(err.message);
      }

      setAddOpen(false);
      showToast('Saved to board ✓');
    },
    [items, showToast]
  );

  /* ── Remove an item ── */
  const handleDelete = useCallback(
    async (id) => {
      const next = items.filter((x) => x.id !== id);

      setItems(next);
      saveItems(next);

      setViewing(null);
      showToast('Removed');
    },
    [items, showToast]
  );

  /* ── Derived values ── */
  const collections = [...new Set(items.map((x) => x.col).filter(Boolean))];
  const pieceCount  = items.length;

  return (
    <div
      style={{
        background:  '#000',
        minHeight:   '100svh',
        color:       '#FAFAFA',
        overflowX:   'hidden',
      }}
    >
      {/* ── iOS safe area spacer ── */}
      <div style={{ height: 'env(safe-area-inset-top, 44px)' }} />

      {/* ── Header ── */}
      <header
        style={{
          padding:        '14px 20px 10px',
          display:        'flex',
          alignItems:     'flex-end',
          justifyContent: 'space-between',
        }}
      >
        {/* Logo + piece count */}
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10 }}>
          <Logo size={26} />
          {ready && (
            <span
              style={{
                fontSize:      11,
                color:         '#3A3A3C',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                fontWeight:    500,
                marginBottom:   3,
              }}
            >
              {tab === 'board'
                ? `${pieceCount} ${pieceCount === 1 ? 'piece' : 'pieces'}`
                : `${collections.length} ${collections.length === 1 ? 'collection' : 'collections'}`
              }
            </span>
          )}
        </div>

        {/* Add button — shortcut in the header */}
        <button
          onClick={() => setAddOpen(true)}
          className="tap"
          aria-label="Add new item"
          style={{
            width:          34,
            height:         34,
            borderRadius:   11,
            background:     '#1C1C1E',
            border:         '0.5px solid rgba(255,255,255,0.07)',
            display:        'flex',
            alignItems:     'center',
            justifyContent: 'center',
            color:          '#FAFAFA',
          }}
        >
          {/* Plus icon — inline SVG so we don't import Lucide just for the header */}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5"  y1="12" x2="19" y2="12" />
          </svg>
        </button>
      </header>

      {/* ── Page content ── */}
      <main
        style={{
          /* Push content above the fixed bottom nav */
          paddingBottom: 'calc(78px + env(safe-area-inset-bottom, 20px))',
        }}
      >
        {!ready ? (
          <PageSpinner />
        ) : tab === 'board' ? (
          <Board items={items} onTap={setViewing} />
        ) : (
          <Collections
            items={items}
            collections={collections}
            onTap={setViewing}
          />
        )}
      </main>

      {/* ── Bottom navigation ── */}
      <BottomNav tab={tab} onTab={setTab} onAdd={() => setAddOpen(true)} />

      {/* ── Add sheet (modal) ── */}
      {addOpen && (
        <AddSheet
          onClose={() => setAddOpen(false)}
          onSave={handleSave}
          collections={collections}
          showToast={showToast}
        />
      )}

      {/* ── Fullscreen viewer ── */}
      {viewing && (
        <Viewer
          item={viewing}
          onClose={() => setViewing(null)}
          onDelete={handleDelete}
        />
      )}

      {/* ── Toast notification ── */}
      <Toast message={toast} />
    </div>
  );
}
