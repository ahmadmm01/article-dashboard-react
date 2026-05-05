import { useState } from 'react';
import BibTeXPreviewTable from '../components/BibTeXPreviewTable';
import { 
  parseBibTeX, 
  detectDuplicateInArticles, 
  detectDuplicateInReferences,
  importBibTeXToArticles,
  importBibTeXToReferences
} from '../utils/bibtexUtils';
import { SAMPLE_BIBTEX } from '../data/sampleData';

export default function BibTeXImport() {
  const [bibtexText, setText] = useState(SAMPLE_BIBTEX);
  const [parsedEntries, setParsedEntries] = useState([]);
  const [selectedEntries, setSelectedEntries] = useState([]);
  const [duplicates, setDuplicates] = useState({});
  const [importDest, setImportDest] = useState('article');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  const handleParse = () => {
    if (!bibtexText.trim()) {
      setMessageType('error');
      setMessage('Please enter BibTeX text');
      return;
    }

    let entries = [];

    try {
      entries = parseBibTeX(bibtexText);
    } catch (error) {
      setMessageType('error');
      setMessage(`BibTeX parsing failed: ${error.message}`);
      return;
    }

    if (entries.length === 0) {
      setMessageType('error');
      setMessage('No valid BibTeX entries found');
      return;
    }

    // Check for duplicates
    const dupMap = {};
    entries.forEach(entry => {
      const entryId = `${entry.entryType}-${entry.citationKey}`;
      if (importDest === 'article') {
        const dup = detectDuplicateInArticles(entry);
        if (dup) dupMap[entryId] = dup;
      } else {
        const dup = detectDuplicateInReferences(entry);
        if (dup) dupMap[entryId] = dup;
      }
    });

    setParsedEntries(entries);
    setDuplicates(dupMap);
    setSelectedEntries(entries.map(e => `${e.entryType}-${e.citationKey}`));
    setMessageType('success');
    setMessage(`Found ${entries.length} BibTeX entries (${Object.keys(dupMap).length} possible duplicates)`);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      setText(event.target.result);
    };
    reader.readAsText(file);
  };

  const handleImport = () => {
    if (selectedEntries.length === 0) {
      setMessageType('error');
      setMessage('Please select entries to import');
      return;
    }

    const selectedParsed = parsedEntries.filter(e => 
      selectedEntries.includes(`${e.entryType}-${e.citationKey}`)
    );

    if (importDest === 'article') {
      const imported = importBibTeXToArticles(selectedParsed);
      setMessageType('success');
      setMessage(`Successfully imported ${imported} article(s)`);
    } else {
      const imported = importBibTeXToReferences(selectedParsed);
      setMessageType('success');
      setMessage(`Successfully imported ${imported} reference(s)`);
    }

    // Reset
    setText('');
    setParsedEntries([]);
    setSelectedEntries([]);
    setDuplicates({});
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">BibTeX Import</h1>
        <p className="text-gray-600 mt-2">Import articles or references from BibTeX files</p>
      </div>

      {/* Import Destination */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <label className="block text-sm font-medium text-gray-700 mb-3">Import Destination</label>
        <div className="flex gap-4">
          <label className="flex items-center">
            <input
              type="radio"
              name="importDest"
              value="article"
              checked={importDest === 'article'}
              onChange={(e) => setImportDest(e.target.value)}
              className="mr-2"
            />
            <span>Import to Article List</span>
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              name="importDest"
              value="reference"
              checked={importDest === 'reference'}
              onChange={(e) => setImportDest(e.target.value)}
              className="mr-2"
            />
            <span>Import to Reference Log</span>
          </label>
        </div>
      </div>

      {/* BibTeX Input */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-4">
        <h2 className="text-lg font-semibold text-gray-900">BibTeX Input</h2>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Paste BibTeX Text</label>
          <textarea
            value={bibtexText}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste your BibTeX entries here..."
            rows="10"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
          />
        </div>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">OR</span>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Upload .bib File</label>
          <input
            type="file"
            accept=".bib"
            onChange={handleFileUpload}
            className="block w-full text-sm text-gray-600 file:px-4 file:py-2 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          />
        </div>

        <button
          onClick={handleParse}
          className="w-full px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          Parse BibTeX
        </button>
      </div>

      {/* Messages */}
      {message && (
        <div className={`p-4 rounded-lg ${
          messageType === 'error' 
            ? 'bg-red-50 border border-red-200 text-red-800'
            : 'bg-green-50 border border-green-200 text-green-800'
        }`}>
          {message}
        </div>
      )}

      {/* Preview Table */}
      {parsedEntries.length > 0 && (
        <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Preview ({selectedEntries.length}/{parsedEntries.length} selected)</h2>
          <BibTeXPreviewTable
            entries={parsedEntries}
            selectedEntries={selectedEntries}
            onToggleSelect={setSelectedEntries}
            duplicates={duplicates}
          />
        </div>
      )}

      {/* Import Button */}
      {parsedEntries.length > 0 && (
        <div className="flex justify-end">
          <button
            onClick={handleImport}
            className="px-8 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors"
          >
            Import Selected ({selectedEntries.length})
          </button>
        </div>
      )}
    </div>
  );
}
