import { NAVIGATION_ITEMS } from '../data/constants';

export default function Sidebar({ isOpen, onToggle, currentPage, onNavigate }) {
  return (
    <aside
      className={`${
        isOpen ? 'w-64' : 'w-20'
      } bg-gradient-to-b from-blue-900 to-blue-800 text-white transition-all duration-300 border-r border-blue-700 flex flex-col`}
    >
      {/* Header */}
      <div className="p-4 border-b border-blue-700 flex items-center justify-between">
        {isOpen && (
          <div>
            <h1 className="text-xl font-bold">Article</h1>
            <p className="text-xs text-blue-200">Dashboard</p>
          </div>
        )}
        <button
          onClick={onToggle}
          className="p-1 hover:bg-blue-700 rounded transition-colors"
          title={isOpen ? 'Collapse' : 'Expand'}
        >
          {isOpen ? '◀' : '▶'}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 space-y-2 px-3 overflow-y-auto">
        {NAVIGATION_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
              currentPage === item.id
                ? 'bg-blue-600 text-white'
                : 'hover:bg-blue-700 text-blue-100'
            }`}
            title={!isOpen ? item.label : ''}
          >
            <span className="text-xl">{item.icon}</span>
            {isOpen && <span className="text-sm">{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-blue-700 text-xs text-blue-200">
        {isOpen && <p>© 2025 Article Dashboard</p>}
      </div>
    </aside>
  );
}
