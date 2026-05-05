// Article utility functions
import { loadFromLocalStorage, saveToLocalStorage, STORAGE_KEYS_EXPORT } from './storage';

const extractSequentialNumber = (id, prefix) => {
  if (!id || !id.startsWith(prefix)) {
    return null;
  }

  const numericPart = id.slice(prefix.length);
  const parsed = Number.parseInt(numericPart, 10);
  return Number.isFinite(parsed) ? parsed : null;
};

export const generateSequentialId = (items, prefix, idKey = 'id', padLength = 3) => {
  const nextNumber = (items || [])
    .map(item => extractSequentialNumber(item?.[idKey], prefix))
    .filter(number => Number.isFinite(number))
    .reduce((max, number) => Math.max(max, number), 0) + 1;

  return `${prefix}${String(nextNumber).padStart(padLength, '0')}`;
};

export const generateArticleId = () => {
  const articles = loadFromLocalStorage(STORAGE_KEYS_EXPORT.ARTICLES) || [];
  return generateSequentialId(articles, 'ART-');
};

export const generateJournalId = () => {
  const journals = loadFromLocalStorage(STORAGE_KEYS_EXPORT.JOURNALS) || [];
  return generateSequentialId(journals, 'JNL-');
};

export const generateReferenceId = () => {
  const references = loadFromLocalStorage(STORAGE_KEYS_EXPORT.REFERENCES) || [];
  return generateSequentialId(references, 'REF-');
};

export const getArticleStats = () => {
  const articles = loadFromLocalStorage(STORAGE_KEYS_EXPORT.ARTICLES) || [];
  
  const stats = {
    total: articles.length,
    byStatus: {},
    byPriority: {
      High: 0,
      Medium: 0,
      Low: 0,
    },
  };

  const statuses = [
    'Idea', 'Drafting', 'Experiment', 'Result Analysis', 'Internal Review',
    'Ready to Submit', 'Submitted', 'With Editor', 'Under Review', 'Revision',
    'Resubmitted', 'Accepted', 'Rejected', 'Published', 'Withdrawn'
  ];

  statuses.forEach(status => {
    stats.byStatus[status] = 0;
  });

  articles.forEach(article => {
    if (article.status && stats.byStatus.hasOwnProperty(article.status)) {
      stats.byStatus[article.status]++;
    }
    if (article.priority && stats.byPriority.hasOwnProperty(article.priority)) {
      stats.byPriority[article.priority]++;
    }
  });

  return stats;
};

export const getOngoingArticles = () => {
  const articles = loadFromLocalStorage(STORAGE_KEYS_EXPORT.ARTICLES) || [];
  const activeStatuses = [
    'Idea', 'Drafting', 'Experiment', 'Result Analysis', 'Internal Review',
    'Ready to Submit', 'Revision', 'Resubmitted'
  ];
  
  return articles.filter(article => activeStatuses.includes(article.status));
};

export const getSubmittedArticles = () => {
  const articles = loadFromLocalStorage(STORAGE_KEYS_EXPORT.ARTICLES) || [];
  const submittedStatuses = [
    'Submitted', 'With Editor', 'Under Review', 'Revision', 'Resubmitted',
    'Accepted', 'Rejected', 'Published'
  ];
  
  return articles.filter(article => submittedStatuses.includes(article.status));
};

export const getLatestArticles = (limit = 5) => {
  const articles = loadFromLocalStorage(STORAGE_KEYS_EXPORT.ARTICLES) || [];
  return articles
    .sort((a, b) => new Date(b.lastUpdated || 0) - new Date(a.lastUpdated || 0))
    .slice(0, limit);
};

export const searchArticles = (query) => {
  const articles = loadFromLocalStorage(STORAGE_KEYS_EXPORT.ARTICLES) || [];
  const lowerQuery = query.toLowerCase();
  
  return articles.filter(article => 
    (article.title && article.title.toLowerCase().includes(lowerQuery)) ||
    (article.topic && article.topic.toLowerCase().includes(lowerQuery)) ||
    (article.journal && article.journal.toLowerCase().includes(lowerQuery)) ||
    (article.doi && article.doi.toLowerCase().includes(lowerQuery)) ||
    (article.citationKey && article.citationKey.toLowerCase().includes(lowerQuery)) ||
    (article.id && article.id.toLowerCase().includes(lowerQuery))
  );
};

export const filterArticles = (articles, status, priority) => {
  let filtered = articles;
  
  if (status && status !== 'All') {
    filtered = filtered.filter(a => a.status === status);
  }
  
  if (priority && priority !== 'All') {
    filtered = filtered.filter(a => a.priority === priority);
  }
  
  return filtered;
};

export const addArticle = (article) => {
  const articles = loadFromLocalStorage(STORAGE_KEYS_EXPORT.ARTICLES) || [];
  const newArticle = {
    id: article.id || generateArticleId(),
    ...article,
    lastUpdated: new Date().toISOString().split('T')[0],
    createdAt: article.createdAt || new Date().toISOString().split('T')[0],
  };
  articles.push(newArticle);
  saveToLocalStorage(STORAGE_KEYS_EXPORT.ARTICLES, articles);
  return newArticle;
};

export const updateArticle = (id, article) => {
  const articles = loadFromLocalStorage(STORAGE_KEYS_EXPORT.ARTICLES) || [];
  const index = articles.findIndex(a => a.id === id);
  
  if (index !== -1) {
    articles[index] = {
      ...articles[index],
      ...article,
      lastUpdated: new Date().toISOString().split('T')[0],
    };
    saveToLocalStorage(STORAGE_KEYS_EXPORT.ARTICLES, articles);
    return articles[index];
  }
  
  return null;
};

export const deleteArticle = (id) => {
  const articles = loadFromLocalStorage(STORAGE_KEYS_EXPORT.ARTICLES) || [];
  const filtered = articles.filter(a => a.id !== id);
  saveToLocalStorage(STORAGE_KEYS_EXPORT.ARTICLES, filtered);
  return true;
};

export const getArticleById = (id) => {
  const articles = loadFromLocalStorage(STORAGE_KEYS_EXPORT.ARTICLES) || [];
  return articles.find(a => a.id === id);
};
