// Storage utility functions
const STORAGE_KEYS = {
  ARTICLES: 'articles',
  JOURNALS: 'journals',
  REFERENCES: 'references',
};

const DB_NAME = 'article-publication-dashboard-db';
const DB_VERSION = 1;
const STORE_NAME = 'app-state';
const RECORD_ID = 'dashboard-state';

const createEmptyState = () => ({
  articles: [],
  journals: [],
  references: [],
});

const createDefaultMeta = () => ({
  hasSeededSampleData: false,
});

const cloneMeta = (meta) => ({
  ...createDefaultMeta(),
  ...(meta || {}),
});

const createEmptyRecord = () => ({
  ...createEmptyState(),
  meta: createDefaultMeta(),
});

let cachedState = createEmptyRecord();
let storageReady = false;
let dbPromise = null;
let persistQueue = Promise.resolve();

const cloneState = (data) => ({
  articles: Array.isArray(data?.articles) ? [...data.articles] : [],
  journals: Array.isArray(data?.journals) ? [...data.journals] : [],
  references: Array.isArray(data?.references) ? [...data.references] : [],
});

const cloneRecord = (data) => ({
  ...cloneState(data),
  meta: cloneMeta(data?.meta),
});

const readLegacyLocalStorage = () => {
  try {
    return {
      articles: JSON.parse(localStorage.getItem(STORAGE_KEYS.ARTICLES) || '[]'),
      journals: JSON.parse(localStorage.getItem(STORAGE_KEYS.JOURNALS) || '[]'),
      references: JSON.parse(localStorage.getItem(STORAGE_KEYS.REFERENCES) || '[]'),
    };
  } catch (error) {
    console.error('Error reading legacy localStorage:', error);
    return createEmptyState();
  }
};

const clearLegacyLocalStorage = () => {
  try {
    localStorage.removeItem(STORAGE_KEYS.ARTICLES);
    localStorage.removeItem(STORAGE_KEYS.JOURNALS);
    localStorage.removeItem(STORAGE_KEYS.REFERENCES);
  } catch (error) {
    console.error('Error clearing legacy localStorage:', error);
  }
};

const writeLegacyLocalStorage = (data) => {
  try {
    localStorage.setItem(STORAGE_KEYS.ARTICLES, JSON.stringify(data.articles || []));
    localStorage.setItem(STORAGE_KEYS.JOURNALS, JSON.stringify(data.journals || []));
    localStorage.setItem(STORAGE_KEYS.REFERENCES, JSON.stringify(data.references || []));
  } catch (error) {
    console.error('Error writing legacy localStorage:', error);
  }
};

const supportsIndexedDB = () => typeof indexedDB !== 'undefined';

const openDatabase = () => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    request.onblocked = () => reject(new Error('IndexedDB open blocked'));
  });
};

const getDatabase = async () => {
  if (!dbPromise) {
    dbPromise = openDatabase();
  }
  return dbPromise;
};

const readStateFromIndexedDB = async () => {
  const db = await getDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readonly');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.get(RECORD_ID);

    request.onsuccess = () => {
      resolve(request.result ? cloneRecord(request.result) : null);
    };

    request.onerror = () => reject(request.error);
  });
};

const writeStateToIndexedDB = async (data) => {
  const db = await getDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.put({
      id: RECORD_ID,
      ...cloneRecord(data),
    });

    request.onsuccess = () => resolve(true);
    request.onerror = () => reject(request.error);
  });
};

const persistState = (data) => {
  const snapshot = cloneRecord(data);
  persistQueue = persistQueue
    .then(async () => {
      if (supportsIndexedDB()) {
        await writeStateToIndexedDB(snapshot);
        clearLegacyLocalStorage();
      } else {
        writeLegacyLocalStorage(snapshot);
      }
    })
    .catch((error) => {
      console.error('Error persisting storage state:', error);
    });

  return persistQueue;
};

export const initStorage = async () => {
  if (storageReady) {
    return cloneState(cachedState);
  }

  if (supportsIndexedDB()) {
    try {
      const storedState = await readStateFromIndexedDB();

      if (storedState) {
        cachedState = cloneRecord(storedState);
      } else {
        const legacyState = readLegacyLocalStorage();
        cachedState = {
          ...cloneState(legacyState),
          meta: createDefaultMeta(),
        };
        await persistState(cachedState);
      }
    } catch (error) {
      console.error('IndexedDB init failed, falling back to memory/legacy storage:', error);
      cachedState = {
        ...cloneState(readLegacyLocalStorage()),
        meta: createDefaultMeta(),
      };
    }
  } else {
    cachedState = {
      ...cloneState(readLegacyLocalStorage()),
      meta: createDefaultMeta(),
    };
  }

  storageReady = true;
  return cloneState(cachedState);
};

export const loadFromLocalStorage = (key) => {
  const value = cachedState?.[key];
  return Array.isArray(value) ? [...value] : [];
};

export const saveToLocalStorage = (key, data) => {
  cachedState = {
    ...cachedState,
    [key]: Array.isArray(data) ? [...data] : data,
  };

  storageReady = true;
  return persistState(cachedState);
};

export const getAllStorageData = () => cloneState(cachedState);

export const saveAllStorageData = (data) => {
  cachedState = {
    ...cloneState(data),
    meta: cloneMeta(cachedState?.meta),
  };
  storageReady = true;
  return persistState(cachedState);
};

export const clearAllStorage = () => {
  cachedState = {
    ...createEmptyState(),
    meta: {
      ...cloneMeta(cachedState?.meta),
      hasSeededSampleData: true,
    },
  };
  storageReady = true;

  if (supportsIndexedDB()) {
    return persistState(cachedState);
  }

  clearLegacyLocalStorage();
  return Promise.resolve();
};

export const getStorageMeta = () => cloneMeta(cachedState?.meta);

export const setStorageMeta = (meta) => {
  cachedState = {
    ...cloneRecord(cachedState),
    meta: cloneMeta(meta),
  };

  storageReady = true;
  return persistState(cachedState);
};

export const STORAGE_KEYS_EXPORT = STORAGE_KEYS;
