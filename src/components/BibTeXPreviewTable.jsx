import { useState } from 'react';
import StatusBadge from './StatusBadge';

export default function BibTeXPreviewTable({ 
  entries = [], 
  selectedEntries = [],
  onToggleSelect = null,
  duplicates = {}
}) {
  if (!entries || entries.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500 border border-gray-200 rounded-lg">
        No BibTeX entries to display
      </div>
    );
  }

  return (
    <div className="overflow-x-auto border border-gray-200 rounded-lg">
      <table className="w-full text-sm">
        <thead className="bg-gray-100 border-b border-gray-200">
          <tr>
            <th className="px-4 py-3 text-center w-12">
              <input
                type="checkbox"
                onChange={(e) => {
                  const allIds = entries.map(e => `${e.entryType}-${e.citationKey}`);
                  onToggleSelect?.(e.target.checked ? allIds : []);
                }}
                checked={selectedEntries.length === entries.length && entries.length > 0}
              />
            </th>
            <th className="px-4 py-3 text-left font-semibold text-gray-700">Entry Type</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-700">Citation Key</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-700">Title</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-700">Authors</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-700">Year</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-700">Journal/Conference</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-700">DOI</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-700">Duplicate</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry, idx) => {
            const entryId = `${entry.entryType}-${entry.citationKey}`;
            const duplicate = duplicates[entryId];
            
            return (
              <tr
                key={entryId}
                className={`border-b border-gray-200 hover:bg-gray-50 ${
                  idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                }`}
              >
                <td className="px-4 py-3 text-center">
                  <input
                    type="checkbox"
                    checked={selectedEntries.includes(entryId)}
                    onChange={(e) => {
                      const newSelected = e.target.checked
                        ? [...selectedEntries, entryId]
                        : selectedEntries.filter(id => id !== entryId);
                      onToggleSelect?.(newSelected);
                    }}
                  />
                </td>
                <td className="px-4 py-3 text-gray-700">
                  <span className="inline-block px-2 py-1 rounded text-xs font-semibold bg-blue-50 border border-blue-200 text-blue-800">
                    {entry.entryType}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-700 font-mono text-xs">{entry.citationKey || '-'}</td>
                <td className="px-4 py-3 text-gray-700 max-w-xs truncate">{entry.title || '-'}</td>
                <td className="px-4 py-3 text-gray-700 max-w-xs truncate">{entry.author ? entry.author.substring(0, 40) : '-'}</td>
                <td className="px-4 py-3 text-gray-700">{entry.year || '-'}</td>
                <td className="px-4 py-3 text-gray-700 max-w-xs truncate">
                  {entry.journal || entry.booktitle || '-'}
                </td>
                <td className="px-4 py-3 text-gray-700 max-w-xs truncate font-mono text-xs">
                  {entry.doi || entry.url ? (entry.doi || entry.url).substring(0, 30) : '-'}
                </td>
                <td className="px-4 py-3">
                  {duplicate ? (
                    <span className="inline-block px-2 py-1 rounded text-xs font-semibold bg-yellow-50 border border-yellow-200 text-yellow-800">
                      {duplicate.type}
                    </span>
                  ) : (
                    <span className="text-gray-400 text-xs">-</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
