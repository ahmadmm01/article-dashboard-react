# Setup & Installation Guide

## Prerequisites

Before you begin, make sure you have installed:
- **Node.js** (version 14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**

## Quick Start

### Step 1: Open Terminal/PowerShell

Navigate to the project folder:

```bash
cd your-project-folder
# or on Windows:
cd path\to\article-dashboard-react
```

### Step 2: Install Dependencies

Install all required packages:

```bash
npm install
```

This will download and install:
- React 18
- Vite 4
- Tailwind CSS
- BibTeX parser
- And other dependencies

**Expected time: 2-5 minutes depending on internet speed**

### Step 3: Start Development Server

Start the local development server:

```bash
npm run dev
```

You should see output like:
```
  VITE v4.3.9  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

### Step 4: Open in Browser

Automatically opens at `http://localhost:5173/` or manually open it in your browser.

## First Time Usage

### Sample Data

When you first open the app, it automatically loads 3 sample articles:
1. **ART-001**: Vision-Based Poultry Behavior Monitoring (Status: Drafting)
2. **ART-002**: Sensor and Vision Fusion (Status: Idea)
3. **ART-003**: Optical Flow-Based Activity Scoring (Status: Experiment)

You can modify, delete, or add more articles as needed.

### Sample BibTeX

The BibTeX Import page comes with sample BibTeX entries that you can use to test the import feature.

## File Structure Overview

```
article-dashboard-react/
│
├── src/
│   ├── components/          # UI Components
│   │   ├── Layout.jsx
│   │   ├── Sidebar.jsx
│   │   ├── ArticleForm.jsx
│   │   ├── ArticleTable.jsx
│   │   └── ... (other components)
│   │
│   ├── pages/               # Page Views
│   │   ├── Dashboard.jsx
│   │   ├── ArticleList.jsx
│   │   ├── BibTeXImport.jsx
│   │   └── ... (other pages)
│   │
│   ├── utils/               # Helper Functions
│   │   ├── storage.js       # LocalStorage management
│   │   ├── articleUtils.js  # Article operations
│   │   ├── bibtexUtils.js   # BibTeX parsing
│   │   └── ...
│   │
│   ├── data/                # Constants & Sample Data
│   │   ├── constants.js
│   │   └── sampleData.js
│   │
│   ├── App.jsx              # Main App Component
│   ├── main.jsx             # React Entry Point
│   └── index.css            # Global Styles
│
├── public/                  # Static Files
├── index.html               # HTML Template
├── vite.config.js           # Vite Configuration
├── tailwind.config.js       # Tailwind Configuration
├── postcss.config.js        # PostCSS Configuration
├── package.json             # Dependencies
└── README.md                # Documentation
```

## Available Commands

### Development
```bash
npm run dev      # Start development server
```

### Production Build
```bash
npm run build    # Build for production
npm run preview  # Preview production build locally
```

## Features

### ✓ Dashboard
- View total articles count
- Statistics by status and priority
- Display latest articles

### ✓ Article List
- Add, edit, delete articles
- Search by title, topic, journal, DOI
- Filter by status and priority
- Responsive table view

### ✓ Ongoing Articles
- Track articles still in progress
- View active tasks and progress percentage

### ✓ Submission Tracker
- Monitor submitted articles
- Track journal reviews and decisions
- View publication status

### ✓ Journal Target
- Manage target journals
- Track journal metrics (SJR, Quartile, APC)
- Add notes and requirements

### ✓ Reference Log
- Store research references
- Track citation placement
- Link to original papers

### ✓ BibTeX Import
- Paste or upload .bib files
- Parse multiple entries at once
- Preview before importing
- Automatic duplicate detection
- Import to Articles or References

### ✓ Backup & Restore
- Export all data as JSON
- Import from backup files
- Reset all data (with confirmation)
- View storage statistics

## Data Storage

### How It Works
- All data is stored in browser's **IndexedDB** (client-side database)
- Data persists permanently unless manually cleared or Reset is used
- No internet needed (works completely offline)
- No backend server required - all data stays on your device

### Storage Capacity
- IndexedDB limit: typically 100MB+ (browser dependent)
- Easily accommodates tens of thousands of articles
- Much more reliable than localStorage for large datasets

### Backup Data
1. Go to **Backup & Restore**
2. Click **"Export JSON"**
3. Save file somewhere safe
4. To restore: Click **"Import JSON"** and select file

## Troubleshooting

### Problem: npm install fails

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Try installing again
npm install
```

### Problem: Port 5173 already in use

The app will automatically find another available port. Check terminal output for the correct URL.

### Problem: Tailwind CSS not loading

Make sure you ran `npm install` completely:
```bash
npm install
```

Then restart with:
```bash
npm run dev
```

### Problem: No sample data showing

**Solution:**
1. Go to **Backup & Restore**
2. Click **"Reset Data"**
3. Refresh the page (F5)
4. Sample data will load automatically

## Browser Support

Works best on:
- ✓ Chrome/Chromium
- ✓ Firefox
- ✓ Safari
- ✓ Edge

## Performance Tips

1. **Regular Backups**: Export data weekly
2. **Clean Up**: Delete old completed articles
3. **Browser Cache**: Clear occasionally for best performance

## Getting Help

Check the README.md for:
- Feature descriptions
- Article status options
- BibTeX import guidelines

## Next Steps

1. ✓ Navigate to Dashboard to see overview
2. ✓ Click "+ Add Article" to create articles
3. ✓ Try importing BibTeX from the BibTeX Import page
4. ✓ Export your data to backup

## Development

### Adding New Features

1. Create component in `src/components/`
2. Create page in `src/pages/` (if needed)
3. Add utility functions in `src/utils/`
4. Update `App.jsx` to add new route

### Modifying Styles

- Edit `src/index.css` for global styles
- Use Tailwind CSS classes in components
- Configure `tailwind.config.js` for custom theme

## Deployment

To deploy this app to production:

1. Build the project:
   ```bash
   npm run build
   ```

2. Upload the `dist/` folder to your hosting service

Recommended hosts (free tier available):
- Vercel
- Netlify
- GitHub Pages
- Surge.sh

## License

MIT - Free to use and modify

---

**Enjoy using Article Publication Dashboard!** 🎓📚
