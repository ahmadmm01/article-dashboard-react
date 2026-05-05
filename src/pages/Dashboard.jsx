import { useEffect, useState } from 'react';
import StatCard from '../components/StatCard';
import ArticleTable from '../components/ArticleTable';
import ArticleDetailModal from '../components/ArticleDetailModal';
import { getArticleStats, getLatestArticles } from '../utils/articleUtils';
import { formatDate } from '../utils/formatters';
import { sortData } from '../utils/sortUtils';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [latestArticles, setLatestArticles] = useState([]);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [sortBy, setSortBy] = useState(null);
  const [sortDirection, setSortDirection] = useState(null);

  useEffect(() => {
    updateData();
    const interval = setInterval(updateData, 1000);
    return () => clearInterval(interval);
  }, []);

  const updateData = () => {
    setStats(getArticleStats());
    setLatestArticles(getLatestArticles());
  };

  const handleViewArticle = (article) => {
    setSelectedArticle(article);
  };

  const handleCloseDetail = () => {
    setSelectedArticle(null);
  };

  if (!stats) return <div className="text-center py-8">Loading...</div>;

  const statuses = [
    'Idea', 'Drafting', 'Experiment', 'Result Analysis', 'Internal Review',
    'Ready to Submit', 'Submitted', 'With Editor', 'Under Review', 'Revision',
    'Resubmitted', 'Accepted', 'Rejected', 'Published', 'Withdrawn'
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Overview of your research articles</p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="Total Articles" value={stats.total} color="blue" />
        <StatCard 
          title="High Priority" 
          value={stats.byPriority['High'] || 0}
          color="red"
        />
        <StatCard 
          title="Medium Priority" 
          value={stats.byPriority['Medium'] || 0}
          color="orange"
        />
        <StatCard 
          title="Low Priority" 
          value={stats.byPriority['Low'] || 0}
          color="green"
        />
      </div>

      {/* Status Distribution */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Articles by Status</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {statuses.map(status => (
            <div 
              key={status}
              className="p-3 rounded-lg border border-gray-200 text-center bg-gray-50 hover:bg-gray-100 transition-colors"
            >
              <p className="text-2xl font-bold text-blue-600">{stats.byStatus[status] || 0}</p>
              <p className="text-xs text-gray-600 mt-1">{status}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Latest Articles */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Latest Articles</h2>
        {latestArticles.length > 0 ? (
          <ArticleTable
            articles={sortData(latestArticles, sortBy, sortDirection)}
            columns={[
              { key: 'id', label: 'ID', width: '80px' },
              { key: 'title', label: 'Title', width: 'auto' },
              { key: 'status', label: 'Status', width: '120px' },
              { key: 'progress', label: 'Progress', width: '100px' },
              { key: 'lastUpdated', label: 'Updated', width: '100px' },
            ]}
            onRowClick={handleViewArticle}
            sortBy={sortBy}
            sortDirection={sortDirection}
            onSortChange={(key, direction) => {
              setSortBy(key);
              setSortDirection(direction);
            }}
          />
        ) : (
          <p className="text-gray-500">No articles yet</p>
        )}
      </div>

      {selectedArticle && (
        <ArticleDetailModal article={selectedArticle} onClose={handleCloseDetail} />
      )}
    </div>
  );
}
