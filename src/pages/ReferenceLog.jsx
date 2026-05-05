import { useState, useEffect } from 'react';
import SearchFilterBar from '../components/SearchFilterBar';
import Modal from '../components/Modal';
import { loadFromLocalStorage, saveToLocalStorage, STORAGE_KEYS_EXPORT } from '../utils/storage';
import { generateReferenceId } from '../utils/articleUtils';
import { sortData, getNextSortDirection, getSortIndicator } from '../utils/sortUtils';

export default function ReferenceLog() {
  const [references, setReferences] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingRef, setEditingRef] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState(null);
  const [sortDirection, setSortDirection] = useState(null);
  const [formData, setFormData] = useState({
    referenceTitle: '',
    authors: '',
    year: '',
    journalConference: '',
    doi: '',
    citationKey: '',
    sourceType: 'article',
    mainContribution: '',
    methodUsed: '',
    dataset: '',
    metrics: '',
    relevanceToMyPaper: '',
    citationPlacement: '',
    notes: '',
  });

  useEffect(() => {
    loadReferences();
  }, []);

  const loadReferences = () => {
    const data = loadFromLocalStorage(STORAGE_KEYS_EXPORT.REFERENCES) || [];
    setReferences(data);
  };

  const handleSave = () => {
    let data = loadFromLocalStorage(STORAGE_KEYS_EXPORT.REFERENCES) || [];

    if (editingRef) {
      data = data.map(r => r.id === editingRef.id ? { ...formData, id: editingRef.id } : r);
    } else {
      data.push({
        ...formData,
        id: generateReferenceId(),
        createdAt: new Date().toISOString().split('T')[0],
      });
    }

    saveToLocalStorage(STORAGE_KEYS_EXPORT.REFERENCES, data);
    loadReferences();
    setShowForm(false);
    setEditingRef(null);
    resetForm();
  };

  const handleEdit = (ref) => {
    setEditingRef(ref);
    setFormData(ref);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    const data = (loadFromLocalStorage(STORAGE_KEYS_EXPORT.REFERENCES) || []).filter(r => r.id !== id);
    saveToLocalStorage(STORAGE_KEYS_EXPORT.REFERENCES, data);
    loadReferences();
  };

  const resetForm = () => {
    setFormData({
      referenceTitle: '',
      authors: '',
      year: '',
      journalConference: '',
      doi: '',
      citationKey: '',
      sourceType: 'article',
      mainContribution: '',
      methodUsed: '',
      dataset: '',
      metrics: '',
      relevanceToMyPaper: '',
      citationPlacement: '',
      notes: '',
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  let displayReferences = references;
  if (searchQuery) {
    const lowerQuery = searchQuery.toLowerCase();
    displayReferences = references.filter(r =>
      (r.referenceTitle && r.referenceTitle.toLowerCase().includes(lowerQuery)) ||
      (r.authors && r.authors.toLowerCase().includes(lowerQuery)) ||
      (r.citationKey && r.citationKey.toLowerCase().includes(lowerQuery))
    );
  }

  // Apply sorting
  displayReferences = sortData(displayReferences, sortBy, sortDirection);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reference Log</h1>
          <p className="text-gray-600 mt-2">Manage research references and citations</p>
        </div>
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            + Add Reference
          </button>
        )}
      </div>

      {showForm && (
        <Modal
          title={editingRef ? 'Edit Reference' : 'Add New Reference'}
          onClose={() => {
            setShowForm(false);
            setEditingRef(null);
            resetForm();
          }}
          maxWidth="max-w-4xl"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Reference Title *</label>
                <input
                  type="text"
                  name="referenceTitle"
                  value={formData.referenceTitle}
                  onChange={handleChange}
                  placeholder="Title"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Authors</label>
                <input
                  type="text"
                  name="authors"
                  value={formData.authors}
                  onChange={handleChange}
                  placeholder="Author names"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Year</label>
                <input
                  type="text"
                  name="year"
                  value={formData.year}
                  onChange={handleChange}
                  placeholder="Year"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Journal/Conference</label>
                <input
                  type="text"
                  name="journalConference"
                  value={formData.journalConference}
                  onChange={handleChange}
                  placeholder="Journal or Conference"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">DOI/Link</label>
                <input
                  type="text"
                  name="doi"
                  value={formData.doi}
                  onChange={handleChange}
                  placeholder="DOI or URL"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Citation Key</label>
                <input
                  type="text"
                  name="citationKey"
                  value={formData.citationKey}
                  onChange={handleChange}
                  placeholder="Citation key"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Source Type</label>
                <select
                  name="sourceType"
                  value={formData.sourceType}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option>article</option>
                  <option>inproceedings</option>
                  <option>book</option>
                  <option>misc</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Relevance to My Paper</label>
                <input
                  type="text"
                  name="relevanceToMyPaper"
                  value={formData.relevanceToMyPaper}
                  onChange={handleChange}
                  placeholder="Relevance description"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Main Contribution</label>
              <textarea
                name="mainContribution"
                value={formData.mainContribution}
                onChange={handleChange}
                rows="2"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex gap-4 justify-end pt-4 border-t border-gray-200">
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingRef(null);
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
        placeholder="Search by title, authors, or citation key..."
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
          <option value="referenceTitle">Title</option>
          <option value="authors">Authors</option>
          <option value="year">Year</option>
          <option value="journalConference">Journal/Conference</option>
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
        {displayReferences.length === 0 ? (
          <div className="bg-white rounded-lg border border-gray-200 p-6 text-center text-gray-500">
            No references found
          </div>
        ) : (
          displayReferences.map(ref => (
            <div key={ref.id} className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900">{ref.referenceTitle}</h3>
                  <p className="text-sm text-gray-600">{ref.authors} ({ref.year})</p>
                  <p className="text-sm text-gray-600 mt-1">{ref.journalConference}</p>
                  {ref.citationKey && (
                    <p className="text-xs text-gray-500 mt-2 font-mono">{ref.citationKey}</p>
                  )}
                  {ref.relevanceToMyPaper && (
                    <p className="text-sm text-gray-700 mt-2">Relevance: {ref.relevanceToMyPaper}</p>
                  )}
                </div>
                <div className="flex gap-2 ml-4">
                  <button
                    onClick={() => handleEdit(ref)}
                    className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(ref.id)}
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
