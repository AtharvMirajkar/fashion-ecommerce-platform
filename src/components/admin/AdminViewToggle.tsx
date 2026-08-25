'use client';

import { LayoutGrid, Table2 } from 'lucide-react';

type AdminView = 'table' | 'cards';

interface AdminViewToggleProps {
  view: AdminView;
  setView: (view: AdminView) => void;
}

export default function AdminViewToggle({ view, setView }: AdminViewToggleProps) {
  return (
    <div className="admin-view-toggle" role="group" aria-label="Choose admin data view">
      <button
        type="button"
        className={view === 'table' ? 'active' : ''}
        onClick={() => setView('table')}
        aria-pressed={view === 'table'}
      >
        <Table2 size={14} />
        Table
      </button>
      <button
        type="button"
        className={view === 'cards' ? 'active' : ''}
        onClick={() => setView('cards')}
        aria-pressed={view === 'cards'}
      >
        <LayoutGrid size={14} />
        Cards
      </button>
    </div>
  );
}
