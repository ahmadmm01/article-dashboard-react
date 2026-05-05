import { useState, useEffect } from 'react';
import SearchFilterBar from '../components/SearchFilterBar';
import { loadFromLocalStorage, saveToLocalStorage, STORAGE_KEYS_EXPORT } from '../utils/storage';
import { generateJournalId } from '../utils/articleUtils';
import Modal from '../components/Modal';
import { sortData, getNextSortDirection, getSortIndicator } from '../utils/sortUtils';

export default function JournalTarget() {
  const [journals, setJournals] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingJournal, setEditingJournal] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState(null);
  const [sortDirection, setSortDirection] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    publisher: '',
    website: '',
    scopeMatch: '',
    indexing: 'Scopus',
    quartile: 'Q2',
    sjr: '',
    apc: '',
    reviewDuration: '',
    template: 'IEEE',
    acceptedTypes: '',
    wordLimit: '',
    referenceStyle: 'IEEE',
    similarArticles: '',
    notes: '',
  });

  useEffect(() => {
    loadJournals();
  }, []);

  const loadJournals = () => {
    const data = loadFromLocalStorage(STORAGE_KEYS_EXPORT.JOURNALS) || [];
    setJournals(data);
  };

  const handleSave = () => {
    let data = loadFromLocalStorage(STORAGE_KEYS_EXPORT.JOURNALS) || [];
    
    if (editingJournal) {
      data = data.map(j => j.id === editingJournal.id ? { ...formData, id: editingJournal.id } : j);
    } else {
      data.push({
        ...formData,
        id: generateJournalId(),
        createdAt: new Date().toISOString().split('T')[0],
      });
    }

    saveToLocalStorage(STORAGE_KEYS_EXPORT.JOURNALS, data);
    loadJournals();
    setShowForm(false);
    setEditingJournal(null);
    resetForm();
  };

  const handleEdit = (journal) => {
    setEditingJournal(journal);
    setFormData(journal);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    const data = (loadFromLocalStorage(STORAGE_KEYS_EXPORT.JOURNALS) || []).filter(j => j.id !== id);
    saveToLocalStorage(STORAGE_KEYS_EXPORT.JOURNALS, data);
    loadJournals();
  };

  const resetForm = () => {
    setFormData({
      name: '',
      publisher: '',
      website: '',
      scopeMatch: '',
      indexing: 'Scopus',
      quartile: 'Q2',
      sjr: '',
      apc: '',
      reviewDuration: '',
      template: 'IEEE',
      acceptedTypes: '',
      wordLimit: '',
      referenceStyle: 'IEEE',
      similarArticles: '',
      notes: '',
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  let displayJournals = journals;
  if (searchQuery) {
    const lowerQuery = searchQuery.toLowerCase();
    displayJournals = journals.filter(j =>
      (j.name && j.name.toLowerCase().includes(lowerQuery)) ||
      (j.publisher && j.publisher.toLowerCase().includes(lowerQuery)) ||
      (j.indexing && j.indexing.toLowerCase().includes(lowerQuery))
    );
  }

  // Apply sorting
  displayJournals = sortData(displayJournals, sortBy, sortDirection);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Journal Target</h1>
          <p className="text-gray-600 mt-2">Manage target journals for submission</p>
        </div>
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            + Add Journal
          </button>
        )}
      </div>

      {showForm && (
        <Modal
          title={editingJournal ? 'Edit Journal' : 'Add New Journal'}
          onClose={() => {
            setShowForm(false);
            setEditingJournal(null);
            resetForm();
          }}
          maxWidth="max-w-4xl"
        >
          <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Journal Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Journal name"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Publisher</label>
              <input
                type="text"
                name="publisher"
                value={formData.publisher}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Website</label>
              <input
                type="url"
                name="website"
                value={formData.website}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Scope Match</label>
              <input
                type="text"
                name="scopeMatch"
                value={formData.scopeMatch}
                onChange={handleChange}
                placeholder="e.g., High, Medium, Low"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Indexing</label>
              <select
                name="indexing"
                value={formData.indexing}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>Scopus</option>
                <option>Web of Science</option>
                <option>Google Scholar</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Quartile</label>
              <select
                name="quartile"
                value={formData.quartile}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>Q1</option>
                <option>Q2</option>
                <option>Q3</option>
                <option>Q4</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">SJR/CiteScore</label>
              <input
                type="text"
                name="sjr"
                value={formData.sjr}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">APC</label>
              <input
                type="text"
                name="apc"
                value={formData.apc}
                onChange={handleChange}
                placeholder="e.g., $500"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Review Duration</label>
              <input
                type="text"
                name="reviewDuration"
                value={formData.reviewDuration}
                onChange={handleChange}
                placeholder="e.g., 3-4 months"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Template</label>
              <input
                type="text"
                name="template"
                value={formData.template}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Accepted Article Types</label>
              <input
                type="text"
                name="acceptedTypes"
                value={formData.acceptedTypes}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Word Limit</label>
              <input
                type="text"
                name="wordLimit"
                value={formData.wordLimit}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Reference Style</label>
              <input
                type="text"
                name="referenceStyle"
                value={formData.referenceStyle}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows="3"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex gap-4 justify-end pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setEditingJournal(null);
                resetForm();
              }}
              className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700"
            >
              Save
            </button>
          </div>
          </div>
        </Modal>
      )}

      <SearchFilterBar
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
        placeholder="Search by journal name, publisher, or indexing..."
      />

      <div className="flex items-center gap-3 bg-white p-4 rounded-lg border border-gray-200">
        <label className="text-sm font-medium text-gray-700">Sort by:</label>
        <select
          value={sortBy || ''}
          onChange={(e) => {
            const newKey = e.target.value || null;
            if (newKey !== sortBy) {
              setSortBy(newKey);
              setSortDirection(newKey ? 'asc' : null);
            }
          }}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">None</option>
          <option value="name">Name</option>
          <option value="publisher">Publisher</option>
          <option value="quartile">Quartile</option>
          <option value="indexing">Indexing</option>
        </select>
        {sortBy && (
          <>
            <button
              onClick={() => setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 font-medium"
            >
              {getSortIndicator(sortDirection)}
            </button>
            <button
              onClick={() => {
                setSortBy(null);
                setSortDirection(null);
              }}
              className="px-3 py-2 text-sm text-gray-600 hover:text-gray-900"
            >
              Clear
            </button>
          </>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4">
        {displayJournals.length === 0 ? (
          <div className="bg-white rounded-lg border border-gray-200 p-6 text-center text-gray-500">
            No journals found
          </div>
        ) : (
          displayJournals.map(journal => (
            <div key={journal.id} className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{journal.name}</h3>
                  <p className="text-sm text-gray-600">Publisher: {journal.publisher}</p>
                  <div className="flex gap-4 mt-2 text-sm">
                    <span className="text-gray-600">Indexing: {journal.indexing}</span>
                    <span className="text-gray-600">Quartile: {journal.quartile}</span>
                    <span className="text-gray-600">APC: {journal.apc || 'N/A'}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(journal)}
                    className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(journal.id)}
                    className="text-red-600 hover:text-red-800 font-medium text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
