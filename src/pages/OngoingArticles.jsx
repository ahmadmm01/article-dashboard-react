import { useState, useEffect } from 'react';
import ArticleTable from '../components/ArticleTable';
import ArticleDetailModal from '../components/ArticleDetailModal';
import { getOngoingArticles, updateArticle, deleteArticle } from '../utils/articleUtils';
import SearchFilterBar from '../components/SearchFilterBar';
import { sortData } from '../utils/sortUtils';

export default function OngoingArticles() {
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
    const data = getOngoingArticles();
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
      (a.topic && a.topic.toLowerCase().includes(lowerQuery)) ||
      (a.nextAction && a.nextAction.toLowerCase().includes(lowerQuery))
    );
  }

  // Apply sorting
  displayArticles = sortData(displayArticles, sortBy, sortDirection);

  const columns = [
    { key: 'id', label: 'ID', width: '80px' },
    { key: 'title', label: 'Title', width: '220px' },
    { key: 'status', label: 'Status', width: '120px' },
    { key: 'progress', label: 'Progress', width: '100px' },
    { key: 'topic', label: 'Section In Progress', width: '150px' },
    { key: 'nextAction', label: 'Pending Task', width: '200px' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Ongoing Articles</h1>
        <p className="text-gray-600 mt-2">Track articles still in progress</p>
      </div>

      <SearchFilterBar
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
        placeholder="Search by title, topic, or task..."
      />

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Ongoing ({displayArticles.length})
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
