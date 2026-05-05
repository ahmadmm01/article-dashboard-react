import { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import ArticleList from './pages/ArticleList';
import OngoingArticles from './pages/OngoingArticles';
import SubmissionTracker from './pages/SubmissionTracker';
import JournalTarget from './pages/JournalTarget';
import ReferenceLog from './pages/ReferenceLog';
import BibTeXImport from './pages/BibTeXImport';
import BackupRestore from './pages/BackupRestore';
import { initStorage, loadFromLocalStorage, saveAllStorageData, getStorageMeta, setStorageMeta, STORAGE_KEYS_EXPORT } from './utils/storage';
import { SAMPLE_ARTICLES, SAMPLE_JOURNALS, SAMPLE_REFERENCES } from './data/sampleData';

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [storageReady, setStorageReady] = useState(false);

  // Initialize sample data on first load
  useEffect(() => {
    let mounted = true;

    const bootstrapStorage = async () => {
      await initStorage();
      const articles = loadFromLocalStorage(STORAGE_KEYS_EXPORT.ARTICLES);
      const storageMeta = getStorageMeta();

      if ((!articles || articles.length === 0) && !storageMeta.hasSeededSampleData) {
        await saveAllStorageData({
          articles: SAMPLE_ARTICLES,
          journals: SAMPLE_JOURNALS,
          references: SAMPLE_REFERENCES,
        });
        await setStorageMeta({
          ...storageMeta,
          hasSeededSampleData: true,
        });
      } else if (!storageMeta.hasSeededSampleData && articles && articles.length > 0) {
        await setStorageMeta({
          ...storageMeta,
          hasSeededSampleData: true,
        });
      }

      if (mounted) {
        setStorageReady(true);
      }
    };

    bootstrapStorage();

    return () => {
      mounted = false;
    };
  }, []);

  if (!storageReady) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50 text-slate-600">
        Loading IndexedDB storage...
      </div>
    );
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'articles':
        return <ArticleList />;
      case 'ongoing':
        return <OngoingArticles />;
      case 'submission':
        return <SubmissionTracker />;
      case 'journals':
        return <JournalTarget />;
      case 'references':
        return <ReferenceLog />;
      case 'bibtex':
        return <BibTeXImport />;
      case 'backup':
        return <BackupRestore />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout currentPage={currentPage} onNavigate={setCurrentPage}>
      {renderPage()}
    </Layout>
  );
}
