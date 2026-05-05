import { useState } from 'react';
import { exportToJSON, importFromJSON, resetAllData } from '../utils/exportImport';
import { getAllStorageData } from '../utils/storage';

export default function BackupRestore() {
  const [storageStats, setStorageStats] = useState(getAllStorageData());
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  const handleExport = () => {
    try {
      exportToJSON();
      setMessageType('success');
      setMessage('✓ Data exported successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessageType('error');
      setMessage('✗ Export failed: ' + error.message);
    }
  };

  const handleImport = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      await importFromJSON(file);
      setStorageStats(getAllStorageData());
      setMessageType('success');
      setMessage('✓ Data imported successfully!');
      setTimeout(() => setMessage(''), 3000);
      e.target.value = '';
    } catch (error) {
      setMessageType('error');
      setMessage('✗ Import failed: ' + error.message);
    }
  };

  const handleReset = async () => {
    if (window.confirm('Are you sure? This will delete ALL data and cannot be undone.')) {
      await resetAllData();
      setStorageStats(getAllStorageData());
      setMessageType('success');
      setMessage('✓ All data has been reset!');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Backup & Restore</h1>
        <p className="text-gray-600 mt-2">Manage your data backups and storage</p>
      </div>

      {/* Messages */}
      {message && (
        <div className={`p-4 rounded-lg ${
          messageType === 'error' 
            ? 'bg-red-50 border border-red-200 text-red-800'
            : 'bg-green-50 border border-green-200 text-green-800'
        }`}>
          {message}
        </div>
      )}

      {/* Storage Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <p className="text-sm font-medium text-gray-600 mb-2">Articles</p>
          <p className="text-3xl font-bold text-blue-600">{storageStats.articles?.length || 0}</p>
          <p className="text-xs text-gray-500 mt-2">Stored articles</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <p className="text-sm font-medium text-gray-600 mb-2">Journal Targets</p>
          <p className="text-3xl font-bold text-green-600">{storageStats.journals?.length || 0}</p>
          <p className="text-xs text-gray-500 mt-2">Saved journals</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <p className="text-sm font-medium text-gray-600 mb-2">References</p>
          <p className="text-3xl font-bold text-purple-600">{storageStats.references?.length || 0}</p>
          <p className="text-xs text-gray-500 mt-2">Stored references</p>
        </div>
      </div>

      {/* Export Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Export Data</h2>
            <p className="text-gray-600 text-sm mt-1">Download all your data as JSON backup</p>
          </div>
          <button
            onClick={handleExport}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            📥 Export JSON
          </button>
        </div>
      </div>

      {/* Import Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Import Data</h2>
            <p className="text-gray-600 text-sm mt-1">Restore your data from a JSON backup file</p>
          </div>
          <label className="px-6 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors cursor-pointer">
            📤 Import JSON
            <input
              type="file"
              accept=".json"
              onChange={handleImport}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {/* Reset Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Reset All Data</h2>
            <p className="text-gray-600 text-sm mt-1">Delete all data and start fresh (cannot be undone)</p>
          </div>
          <button
            onClick={handleReset}
            className="px-6 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
          >
            🗑️ Reset Data
          </button>
        </div>
      </div>

      {/* Info Box */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="font-semibold text-blue-900 mb-2">💡 About Your Data</h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• All data is stored in your browser's IndexedDB database</li>
          <li>• Data persists even after closing the browser</li>
          <li>• Data is only deleted if you clear browser cache or use Reset</li>
          <li>• Regular backups are recommended using Export JSON</li>
          <li>• Maximum storage limit depends on your browser (typically 5-10MB)</li>
        </ul>
      </div>
    </div>
  );
}
