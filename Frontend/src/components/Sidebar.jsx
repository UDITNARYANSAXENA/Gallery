// components/Sidebar.jsx
import { useState } from 'react';

const Sidebar = ({ setSort, currentSort = 'newest' }) => {
  const [isOpen, setIsOpen] = useState(true); // for mobile collapse if needed

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'popular', label: 'Most Popular' },
  ];

  return (
    <aside
      className={`
        bg-white/80 dark:bg-gray-800/80 
        backdrop-blur-md border-r border-gray-200 dark:border-gray-700
        transition-all duration-300
        ${isOpen ? 'w-72' : 'w-16'} 
        min-h-screen p-5 flex flex-col gap-6
        shadow-sm
      `}
    >
      {/* Header / Toggle (mobile friendly) */}
      <div className="flex items-center justify-between">
        <h2 className={`
          text-xl font-bold text-gray-900 dark:text-white 
          transition-all duration-300
          ${isOpen ? 'opacity-100' : 'opacity-0 w-0'}
        `}>
          Filter & Sort
        </h2>

        {/* Mobile toggle button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
        >
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Sort Section */}
      {isOpen && (
        <div className="space-y-5 animate-fade-in">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Sort Images
            </label>
            <select
              value={currentSort}
              onChange={(e) => setSort(e.target.value)}
              className={`
                w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600
                bg-white dark:bg-gray-700 text-gray-900 dark:text-white
                focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
                shadow-sm hover:border-indigo-400 transition-all duration-200
                cursor-pointer appearance-none
              `}
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E")`,
                backgroundPosition: 'right 1rem center',
                backgroundRepeat: 'no-repeat',
                backgroundSize: '1.5em',
              }}
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* You can add more filters here later */}
          {/* Example: 
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Category
            </label>
            <select className="...">...</select>
          </div>
          */}
        </div>
      )}

      {/* Collapsed icons (optional) */}
      {!isOpen && (
        <div className="flex flex-col items-center gap-6 pt-4">
          <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center">
            <span className="text-indigo-600 dark:text-indigo-400">↕</span>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;