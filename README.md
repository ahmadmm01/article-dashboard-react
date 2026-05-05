# Article Publication Dashboard

A modern web application for tracking research articles and managing academic publications.

## Features

- **Dashboard**: Overview of your research articles with statistics
- **Article List**: Manage all articles with search and filter capabilities
- **Ongoing Articles**: Track articles still in progress
- **Submission Tracker**: Monitor submitted and published articles
- **Journal Target**: Manage target journals for publication
- **Reference Log**: Organize research references and citations
- **BibTeX Import**: Import articles and references from BibTeX files
- **Backup & Restore**: Export/import your data, reset application

## Tech Stack

- **React 18**: Modern UI library
- **Vite**: Fast build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **LocalStorage**: Client-side data persistence
- **BibTeX Parser**: Parse BibTeX format

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Project Structure

```
src/
├── components/          # Reusable React components
│   ├── Layout.jsx
│   ├── Sidebar.jsx
│   ├── StatCard.jsx
│   ├── StatusBadge.jsx
│   ├── ArticleTable.jsx
│   ├── ArticleForm.jsx
│   ├── SearchFilterBar.jsx
│   └── BibTeXPreviewTable.jsx
├── pages/              # Page components
│   ├── Dashboard.jsx
│   ├── ArticleList.jsx
│   ├── OngoingArticles.jsx
│   ├── SubmissionTracker.jsx
│   ├── JournalTarget.jsx
│   ├── ReferenceLog.jsx
│   ├── BibTeXImport.jsx
│   └── BackupRestore.jsx
├── utils/              # Utility functions
│   ├── storage.js      # LocalStorage management
│   ├── articleUtils.js # Article operations
│   ├── bibtexUtils.js  # BibTeX parsing & import
│   ├── exportImport.js # Backup/restore
│   └── formatters.js   # Formatting helpers
├── data/               # Constants and sample data
│   ├── constants.js
│   └── sampleData.js
├── App.jsx             # Main app component
├── main.jsx            # Entry point
└── index.css           # Global styles
```

## Article Statuses

- Idea
- Drafting
- Experiment
- Result Analysis
- Internal Review
- Ready to Submit
- Submitted
- With Editor
- Under Review
- Revision
- Resubmitted
- Accepted
- Rejected
- Published
- Withdrawn

## Data Persistence

All data is stored in browser's **IndexedDB** (client-side database). Data persists across sessions indefinitely. Data will only be lost if:
- Reset Data is used
- IndexedDB is manually cleared via browser settings
- Application data is deleted

**Regular backups are recommended using the Export JSON feature to save your data safely.**

## BibTeX Import

The application supports importing from BibTeX files with the following entry types:
- @article
- @inproceedings
- @conference
- @book
- @incollection
- @phdthesis
- @mastersthesis
- @misc

Duplicate detection checks for:
- DOI matches
- Title matches
- Citation key matches

## Usage Examples

### Adding an Article
1. Go to Article List
2. Click "+ Add Article"
3. Fill in the form fields
4. Click "Add Article"

### Importing from BibTeX
1. Go to BibTeX Import
2. Choose import destination (Article List or Reference Log)
3. Paste BibTeX or upload .bib file
4. Click "Parse BibTeX"
5. Review and select entries
6. Click "Import Selected"

### Exporting Data
1. Go to Backup & Restore
2. Click "Export JSON"
3. Save the downloaded file

### Importing Data
1. Go to Backup & Restore
2. Click "Import JSON"
3. Select your backup file
4. Data will be restored

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Features

- **Table Sorting**: Click column headers in tables to sort (ascending → descending → unsorted)
- **Smart Sorting**: Context-aware sorting for Priority, Status, and Date fields
- **Duplicate Detection**: Automatic duplicate detection when importing BibTeX
- **No Backend Required**: All data stored locally in IndexedDB
- **Offline-First**: Works completely offline after loading
- **Data Ownership**: All data stays on your machine, no cloud sync

## Notes

- This is a local-only application with no backend server
- Data is stored in browser's IndexedDB (typically 100MB+ limit)
- No internet connection required after initial page load
- All processing happens client-side for maximum privacy

## License

MIT

## Author

Created for managing academic research articles and publications.
