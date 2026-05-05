// BibTeX parsing and utility functions
import { loadFromLocalStorage, saveToLocalStorage, STORAGE_KEYS_EXPORT } from './storage';
import { generateArticleId, generateReferenceId } from './articleUtils';

const normalizeBibTeXValue = (value) => {
  if (value == null) {
    return '';
  }

  let result = String(value).trim();

  while (
    (result.startsWith('{') && result.endsWith('}')) ||
    (result.startsWith('"') && result.endsWith('"'))
  ) {
    result = result.slice(1, -1).trim();
  }

  result = result.replace(/[{}]/g, '');
  result = result.replace(/\s+/g, ' ').trim();

  return result;
};

const readBalancedBlock = (text, startIndex, openChar, closeChar) => {
  let depth = 0;
  let index = startIndex;
  let inQuote = false;
  let escaped = false;

  while (index < text.length) {
    const char = text[index];

    if (escaped) {
      escaped = false;
    } else if (char === '\\') {
      escaped = true;
    } else if (char === '"') {
      inQuote = !inQuote;
    } else if (!inQuote) {
      if (char === openChar) {
        depth += 1;
      } else if (char === closeChar) {
        depth -= 1;
        if (depth === 0) {
          return {
            content: text.slice(startIndex + 1, index),
            endIndex: index,
          };
        }
      }
    }

    index += 1;
  }

  throw new Error('Unterminated BibTeX entry');
};

const parseEntryFields = (fieldsText) => {
  const fields = {};
  let index = 0;

  const skipWhitespaceAndCommas = () => {
    while (index < fieldsText.length && /[\s,]/.test(fieldsText[index])) {
      index += 1;
    }
  };

  while (index < fieldsText.length) {
    skipWhitespaceAndCommas();
    if (index >= fieldsText.length) {
      break;
    }

    const nameStart = index;
    while (index < fieldsText.length && /[A-Za-z0-9_:-]/.test(fieldsText[index])) {
      index += 1;
    }

    const fieldName = fieldsText.slice(nameStart, index).trim().toLowerCase();
    if (!fieldName) {
      index += 1;
      continue;
    }

    while (index < fieldsText.length && /\s/.test(fieldsText[index])) {
      index += 1;
    }

    if (fieldsText[index] !== '=') {
      while (index < fieldsText.length && fieldsText[index] !== ',') {
        index += 1;
      }
      continue;
    }

    index += 1;
    while (index < fieldsText.length && /\s/.test(fieldsText[index])) {
      index += 1;
    }

    let rawValue = '';

    if (fieldsText[index] === '{') {
      const balanced = readBalancedBlock(fieldsText, index, '{', '}');
      rawValue = balanced.content;
      index = balanced.endIndex + 1;
    } else if (fieldsText[index] === '"') {
      index += 1;
      let buffer = '';
      let escaped = false;

      while (index < fieldsText.length) {
        const char = fieldsText[index];

        if (escaped) {
          buffer += char;
          escaped = false;
        } else if (char === '\\') {
          escaped = true;
        } else if (char === '"') {
          break;
        } else {
          buffer += char;
        }

        index += 1;
      }

      rawValue = buffer;
      if (fieldsText[index] === '"') {
        index += 1;
      }
    } else {
      const valueStart = index;
      while (index < fieldsText.length && fieldsText[index] !== ',') {
        index += 1;
      }
      rawValue = fieldsText.slice(valueStart, index).trim();
    }

    fields[fieldName] = normalizeBibTeXValue(rawValue);

    while (index < fieldsText.length && fieldsText[index] !== ',') {
      index += 1;
    }

    if (fieldsText[index] === ',') {
      index += 1;
    }
  }

  return fields;
};

// Robust BibTeX parser
export const parseBibTeX = (bibtexString) => {
  if (!bibtexString || bibtexString.trim() === '') {
    return [];
  }

  const entries = [];
  let index = 0;
  const text = bibtexString.replace(/\r\n/g, '\n');

  while (index < text.length) {
    const atIndex = text.indexOf('@', index);
    if (atIndex === -1) {
      break;
    }

    index = atIndex + 1;

    while (index < text.length && /\s/.test(text[index])) {
      index += 1;
    }

    const typeStart = index;
    while (index < text.length && /[A-Za-z]/.test(text[index])) {
      index += 1;
    }

    const entryType = text.slice(typeStart, index).trim().toLowerCase();
    while (index < text.length && /\s/.test(text[index])) {
      index += 1;
    }

    const openChar = text[index];
    const closeChar = openChar === '(' ? ')' : '}';
    if (openChar !== '{' && openChar !== '(') {
      index += 1;
      continue;
    }

    const balanced = readBalancedBlock(text, index, openChar, closeChar);
    const entryBody = balanced.content.trim();
    index = balanced.endIndex + 1;

    const commaIndex = entryBody.indexOf(',');
    if (commaIndex === -1) {
      continue;
    }

    const citationKey = entryBody.slice(0, commaIndex).trim();
    const fieldsText = entryBody.slice(commaIndex + 1).trim();

    if (!entryType || !citationKey) {
      continue;
    }

    const entry = {
      entryType,
      citationKey,
      ...parseEntryFields(fieldsText),
    };

    entries.push(entry);
  }

  return entries;
};

export const normalizeBibTeXEntry = (entry) => {
  if (!entry) {
    return entry;
  }

  const normalized = {};

  Object.entries(entry).forEach(([key, value]) => {
    normalized[key] = typeof value === 'string' ? normalizeBibTeXValue(value) : value;
  });

  return normalized;
};

// Detect duplicate entries
export const detectDuplicateInArticles = (bibtexEntry) => {
  const articles = loadFromLocalStorage(STORAGE_KEYS_EXPORT.ARTICLES) || [];
  const normalizedTitle = bibtexEntry.title ? bibtexEntry.title.trim().toLowerCase() : '';
  const normalizedDoi = bibtexEntry.doi ? bibtexEntry.doi.trim().toLowerCase() : '';
  
  // Check by DOI
  if (normalizedDoi) {
    const doiMatch = articles.find(a => (a.doi || '').trim().toLowerCase() === normalizedDoi);
    if (doiMatch) return { type: 'doi', article: doiMatch };
  }

  // Check by title
  if (normalizedTitle) {
    const titleMatch = articles.find(a => 
      a.title && a.title.trim().toLowerCase() === normalizedTitle
    );
    if (titleMatch) return { type: 'title', article: titleMatch };
  }

  // Check by citation key
  if (bibtexEntry.citationKey) {
    const citationMatch = articles.find(a => 
      a.citationKey === bibtexEntry.citationKey
    );
    if (citationMatch) return { type: 'citationKey', article: citationMatch };
  }

  return null;
};

export const detectDuplicateInReferences = (bibtexEntry) => {
  const references = loadFromLocalStorage(STORAGE_KEYS_EXPORT.REFERENCES) || [];
  const normalizedTitle = bibtexEntry.title ? bibtexEntry.title.trim().toLowerCase() : '';
  const normalizedDoi = bibtexEntry.doi ? bibtexEntry.doi.trim().toLowerCase() : '';
  
  // Check by DOI
  if (normalizedDoi) {
    const doiMatch = references.find(r => (r.doi || '').trim().toLowerCase() === normalizedDoi);
    if (doiMatch) return { type: 'doi', reference: doiMatch };
  }

  // Check by title
  if (normalizedTitle) {
    const titleMatch = references.find(r => 
      (r.title || r.referenceTitle || '').trim().toLowerCase() === normalizedTitle
    );
    if (titleMatch) return { type: 'title', reference: titleMatch };
  }

  // Check by citation key
  if (bibtexEntry.citationKey) {
    const citationMatch = references.find(r => 
      r.citationKey === bibtexEntry.citationKey
    );
    if (citationMatch) return { type: 'citationKey', reference: citationMatch };
  }

  return null;
};

// Map BibTeX to Article
export const mapBibTeXToArticle = (bibtexEntry, nextIdNumber) => {
  const articleType = {
    'article': 'Journal article',
    'inproceedings': 'Conference paper',
    'conference': 'Conference paper',
    'book': 'Book',
    'incollection': 'Book chapter',
    'phdthesis': 'Thesis',
    'mastersthesis': 'Thesis',
    'misc': 'Other',
  };

  const article = {
    id: nextIdNumber ? `ART-${String(nextIdNumber).padStart(3, '0')}` : generateArticleId(),
    title: bibtexEntry.title || '',
    topic: bibtexEntry.keywords || '',
    type: articleType[bibtexEntry.entryType] || 'Other',
    journal: bibtexEntry.journal || bibtexEntry.booktitle || '',
    publisher: bibtexEntry.publisher || '',
    status: 'Published',
    priority: 'Low',
    progress: 100,
    publicationYear: bibtexEntry.year || '',
    doi: bibtexEntry.doi || '',
    citationKey: bibtexEntry.citationKey || '',
    sourceType: bibtexEntry.entryType,
    submissionDate: '',
    actualSubmissionDate: '',
    journalLink: bibtexEntry.url || '',
    finalDecision: 'Published',
    lastUpdated: new Date().toISOString().split('T')[0],
    nextAction: '',
    notes: `Imported from BibTeX. Citation key: ${bibtexEntry.citationKey}`,
    createdAt: new Date().toISOString().split('T')[0],
  };

  return article;
};

// Map BibTeX to Reference
export const mapBibTeXToReference = (bibtexEntry, nextIdNumber) => {
  const reference = {
    id: nextIdNumber ? `REF-${String(nextIdNumber).padStart(3, '0')}` : generateReferenceId(),
    referenceTitle: bibtexEntry.title || '',
    authors: bibtexEntry.author || '',
    year: bibtexEntry.year || '',
    journalConference: bibtexEntry.journal || bibtexEntry.booktitle || '',
    doi: bibtexEntry.doi || bibtexEntry.url || '',
    citationKey: bibtexEntry.citationKey || '',
    sourceType: bibtexEntry.entryType,
    mainContribution: '',
    methodUsed: '',
    dataset: '',
    metrics: '',
    relevanceToMyPaper: '',
    citationPlacement: '',
    notes: `Imported from BibTeX. Citation key: ${bibtexEntry.citationKey}`,
    createdAt: new Date().toISOString().split('T')[0],
  };

  return reference;
};

// Import to Article List
export const importBibTeXToArticles = (bibtexEntries) => {
  const articles = loadFromLocalStorage(STORAGE_KEYS_EXPORT.ARTICLES) || [];
  let importedCount = 0;
  let nextNumber = (articles || [])
    .map(item => {
      if (!item?.id || !item.id.startsWith('ART-')) return null;
      const numericPart = item.id.slice(4);
      const parsed = Number.parseInt(numericPart, 10);
      return Number.isFinite(parsed) ? parsed : null;
    })
    .filter(n => Number.isFinite(n))
    .reduce((max, n) => Math.max(max, n), 0) + 1;

  bibtexEntries.forEach(entry => {
    const duplicate = detectDuplicateInArticles(entry);
    if (!duplicate) {
      const article = mapBibTeXToArticle(entry, nextNumber);
      articles.push(article);
      nextNumber++;
      importedCount++;
    }
  });

  saveToLocalStorage(STORAGE_KEYS_EXPORT.ARTICLES, articles);
  return importedCount;
};

// Import to Reference Log
export const importBibTeXToReferences = (bibtexEntries) => {
  const references = loadFromLocalStorage(STORAGE_KEYS_EXPORT.REFERENCES) || [];
  let importedCount = 0;
  let nextNumber = (references || [])
    .map(item => {
      if (!item?.id || !item.id.startsWith('REF-')) return null;
      const numericPart = item.id.slice(4);
      const parsed = Number.parseInt(numericPart, 10);
      return Number.isFinite(parsed) ? parsed : null;
    })
    .filter(n => Number.isFinite(n))
    .reduce((max, n) => Math.max(max, n), 0) + 1;

  bibtexEntries.forEach(entry => {
    const duplicate = detectDuplicateInReferences(entry);
    if (!duplicate) {
      const reference = mapBibTeXToReference(entry, nextNumber);
      references.push(reference);
      nextNumber++;
      importedCount++;
    }
  });

  saveToLocalStorage(STORAGE_KEYS_EXPORT.REFERENCES, references);
  return importedCount;
};
