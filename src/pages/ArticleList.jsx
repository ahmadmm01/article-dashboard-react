import { useState, useEffect } from 'react';
import ArticleForm from '../components/ArticleForm';
import ArticleTable from '../components/ArticleTable';
import ArticleDetailModal from '../components/ArticleDetailModal';
import Modal from '../components/Modal';
import SearchFilterBar from '../components/SearchFilterBar';
import { 
  loadFromLocalStorage, 
  saveToLocalStorage, 
  STORAGE_KEYS_EXPORT 
} from '../utils/storage';
import { 
  addArticle, 
  updateArticle, 
  deleteArticle, 
  searchArticles, 
  filterArticles 
} from '../utils/articleUtils';
import { sortData } from '../utils/sortUtils';
import { ARTICLE_STATUSES, PRIORITIES } from '../data/constants';

export default function ArticleList() {
  const [articles, setArticles] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingArticle, setEditingArticle] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterPriority, setFilterPriority] = useState('All');
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [sortBy, setSortBy] = useState(null);
  const [sortDirection, setSortDirection] = useState(null);

  useEffect(() => {
    loadArticles();
  }, []);

  const loadArticles = () => {
    const data = loadFromLocalStorage(STORAGE_KEYS_EXPORT.ARTICLES) || [];
    setArticles(data);
  };

  const handleSaveArticle = (formData) => {
    if (editingArticle) {
      updateArticle(editingArticle.id, formData);
    } else {
      addArticle(formData);
    }
    loadArticles();
    setShowForm(false);
    setEditingArticle(null);
  };

  const handleEditArticle = (article) => {
    setEditingArticle(article);
    setShowForm(true);
  };

  const handleDeleteArticle = (id) => {
    deleteArticle(id);
    loadArticles();
  };

  const handleViewArticle = (article) => {
    setSelectedArticle(article);
  };

  const handleCloseDetail = () => {
    setSelectedArticle(null);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingArticle(null);
  };

  // Filter logic
  let displayArticles = articles;
  
  if (searchQuery) {
    displayArticles = searchArticles(searchQuery);
  } else {
    displayArticles = filterArticles(articles, filterStatus, filterPriority);
  }

  // Apply sorting
  displayArticles = sortData(displayArticles, sortBy, sortDirection);

  const columns = [
    { key: 'id', label: 'ID', width: '80px' },
    { key: 'title', label: 'Title', width: '200px' },
    { key: 'topic', label: 'Topic', width: '150px' },
    { key: 'type', label: 'Type', width: '120px' },
    { key: 'journal', label: 'Target Journal', width: '150px' },
    { key: 'status', label: 'Status', width: '120px' },
    { key: 'priority', label: 'Priority', width: '80px' },
    { key: 'progress', label: 'Progress', width: '80px' },
    { key: 'lastUpdated', label: 'Updated', width: '100px' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Article List</h1>
          <p className="text-gray-600 mt-2">Manage all your research articles. Data is stored persistently in IndexedDB, not just session cache.</p>
        </div>
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            + Add Article
          </button>
        )}
      </div>

      {showForm && (
        <Modal
          title={editingArticle ? 'Edit Article' : 'Add New Article'}
          onClose={handleCancelForm}
          maxWidth="max-w-6xl"
        >
          <ArticleForm
            article={editingArticle}
            onSave={handleSaveArticle}
            onCancel={handleCancelForm}
          />
        </Modal>
      )}

      <SearchFilterBar
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
        filterOptions={[
          {
            id: 'status',
            label: 'Status',
            value: filterStatus,
            options: ['All', ...ARTICLE_STATUSES],
          },
          {
            id: 'priority',
            label: 'Priority',
            value: filterPriority,
            options: ['All', ...PRIORITIES],
          },
        ]}
        onFilterChange={(filterId, value) => {
          if (filterId === 'status') setFilterStatus(value);
          if (filterId === 'priority') setFilterPriority(value);
        }}
        placeholder="Search by title, topic, journal, or DOI..."
      />

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Articles ({displayArticles.length})
        </h2>
        <ArticleTable
          articles={displayArticles}
          columns={columns}
          onRowClick={handleViewArticle}
          onEdit={handleEditArticle}
          onDelete={handleDeleteArticle}
          sortBy={sortBy}
          sortDirection={sortDirection}
          onSortChange={(key, direction) => {
            setSortBy(key);
            setSortDirection(direction);
          }}
        />
      </div>

      {selectedArticle && (
        <ArticleDetailModal
          article={selectedArticle}
          onClose={handleCloseDetail}
        />
      )}
    </div>
  );
}
