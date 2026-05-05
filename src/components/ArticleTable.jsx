import { useState } from 'react';
import { formatDate } from '../utils/formatters';
import { getNextSortDirection, getSortIndicator } from '../utils/sortUtils';

export default function ArticleTable({ 
  articles, 
  columns = [],
  onRowClick = null,
  onEdit = null,
  onDelete = null,
  loading = false,
  sortBy = null,
  sortDirection = null,
  onSortChange = null
}) {
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const handleDelete = (article) => {
    if (deleteConfirm === article.id) {
      onDelete(article.id);
      setDeleteConfirm(null);
    } else {
      setDeleteConfirm(article.id);
    }
  };

  const handleHeaderClick = (colKey) => {
    if (!onSortChange) return;
    
    let newDirection = null;
    if (sortBy === colKey) {
      newDirection = getNextSortDirection(sortDirection);
    } else {
      newDirection = 'asc';
    }
    
    onSortChange(colKey, newDirection);
  };

  if (loading) {
    return <div className="text-center py-8 text-gray-500">Loading...</div>;
  }

  if (!articles || articles.length === 0) {
    return <div className="text-center py-8 text-gray-500">No articles found</div>;
  }

  // Default columns if not provided
  const displayColumns = columns.length > 0 ? columns : [
    { key: 'id', label: 'ID', width: '80px' },
    { key: 'title', label: 'Title', width: '250px' },
    { key: 'status', label: 'Status', width: '120px' },
    { key: 'priority', label: 'Priority', width: '80px' },
    { key: 'progress', label: 'Progress', width: '80px' },
  ];

  return (
    <div className="overflow-x-auto border border-gray-200 rounded-lg">
      <table className="w-full text-sm">
        <thead className="bg-gray-100 border-b border-gray-200">
          <tr>
            {displayColumns.map((col) => (
              <th
                key={col.key}
                onClick={() => handleHeaderClick(col.key)}
                className={`px-4 py-3 text-left font-semibold text-gray-700 ${
                  onSortChange ? 'cursor-pointer hover:bg-gray-200' : ''
                } ${sortBy === col.key ? 'bg-gray-200' : ''}`}
                style={{ width: col.width }}
              >
                {col.label}
                {sortBy === col.key && <span className="text-blue-600">{getSortIndicator(sortDirection)}</span>}
              </th>
            ))}
            {(onEdit || onDelete) && (
              <th className="px-4 py-3 text-center font-semibold text-gray-700 w-24">
                Actions
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {articles.map((article, idx) => (
            <tr
              key={article.id}
              onClick={() => onRowClick?.(article)}
              className={`border-b border-gray-200 ${onRowClick ? 'cursor-pointer hover:bg-gray-50' : 'hover:bg-gray-50'} ${
                idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'
              }`}
            >
              {displayColumns.map((col) => (
                <td key={`${article.id}-${col.key}`} className="px-4 py-3 text-gray-700">
                  {col.render ? (
                    col.render(article[col.key], article)
                  ) : col.key === 'progress' ? (
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: `${article[col.key]}%` }}
                      />
                    </div>
                  ) : col.key === 'status' ? (
                    <span className="inline-block px-2 py-1 rounded text-xs font-semibold border bg-blue-50 border-blue-300 text-blue-800">
                      {article[col.key]}
                    </span>
                  ) : col.key === 'priority' ? (
                    <span className="inline-block px-2 py-1 rounded text-xs font-semibold border bg-green-50 border-green-300 text-green-800">
                      {article[col.key]}
                    </span>
                  ) : col.key === 'lastUpdated' ? (
                    formatDate(article[col.key])
                  ) : (
                    String(article[col.key] || '-').substring(0, 50)
                  )}
                </td>
              ))}
              {(onEdit || onDelete) && (
                <td className="px-4 py-3 text-center">
                  <div className="flex gap-2 justify-center">
                    {onEdit && (
                      <button
                        onClick={(event) => {
                          event.stopPropagation();
                          onEdit(article);
                        }}
                        className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                      >
                        Edit
                      </button>
                    )}
                    {onDelete && (
                      <button
                        onClick={(event) => {
                          event.stopPropagation();
                          handleDelete(article);
                        }}
                        className={`font-medium text-sm ${
                          deleteConfirm === article.id
                            ? 'text-red-700 hover:text-red-900 bg-red-100 px-2 py-1 rounded'
                            : 'text-red-600 hover:text-red-800'
                        }`}
                      >
                        {deleteConfirm === article.id ? 'Confirm?' : 'Delete'}
                      </button>
                    )}
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
