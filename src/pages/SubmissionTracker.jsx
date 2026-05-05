import { useState, useEffect } from 'react';
import ArticleTable from '../components/ArticleTable';
import ArticleDetailModal from '../components/ArticleDetailModal';
import { getSubmittedArticles, deleteArticle } from '../utils/articleUtils';
import SearchFilterBar from '../components/SearchFilterBar';
import { sortData } from '../utils/sortUtils';

export default function SubmissionTracker() {
  const [articles, setArticles] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [sortBy, setSortBy] = useState(null);
  const [sortDirection, setSortDirection] = useState(null);

  useEffect(() => {
    loadArticles();
    const interval = setInterval(loadArticles, 1000);
    return () => clearInterval(interval);
  }, []);

  const loadArticles = () => {
    const data = getSubmittedArticles();
    setArticles(data);
  };

  const handleDelete = (id) => {
    deleteArticle(id);
    loadArticles();
  };

  const handleViewArticle = (article) => {
    setSelectedArticle(article);
  };

  const handleCloseDetail = () => {
    setSelectedArticle(null);
  };

  let displayArticles = articles;
  if (searchQuery) {
    const lowerQuery = searchQuery.toLowerCase();
    displayArticles = articles.filter(a =>
      (a.title && a.title.toLowerCase().includes(lowerQuery)) ||
      (a.journal && a.journal.toLowerCase().includes(lowerQuery)) ||
      (a.doi && a.doi.toLowerCase().includes(lowerQuery))
    );
  }

  // Apply sorting
  displayArticles = sortData(displayArticles, sortBy, sortDirection);

  const columns = [
    { key: 'id', label: 'ID', width: '80px' },
    { key: 'title', label: 'Title', width: '220px' },
    { key: 'journal', label: 'Journal/Conference', width: '180px' },
    { key: 'status', label: 'Status', width: '120px' },
    { key: 'actualSubmissionDate', label: 'Submitted Date', width: '130px' },
    { key: 'publicationYear', label: 'Year', width: '70px' },
    { key: 'doi', label: 'DOI', width: '150px' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Submission Tracker</h1>
        <p className="text-gray-600 mt-2">Track submitted and published articles</p>
      </div>

      <SearchFilterBar
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
        placeholder="Search by title, journal, or DOI..."
      />

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Submitted Articles ({displayArticles.length})
        </h2>
        <ArticleTable
          articles={displayArticles}
          columns={columns}
          onRowClick={handleViewArticle}
          onDelete={handleDelete}
          sortBy={sortBy}
          sortDirection={sortDirection}
          onSortChange={(key, direction) => {
            setSortBy(key);
            setSortDirection(direction);
          }}
        />
      </div>

      {selectedArticle && (
        <ArticleDetailModal article={selectedArticle} onClose={handleCloseDetail} />
      )}
    </div>
  );
}
