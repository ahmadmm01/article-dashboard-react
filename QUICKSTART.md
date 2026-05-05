# Article Publication Dashboard - Quick Reference

## 🚀 Quick Start (30 seconds)

```bash
# Navigate to project directory
cd article-dashboard-react

# Install dependencies
npm install

# Start development server
npm run dev
```

Then open: **http://localhost:5173**

---

## 📁 Project Files

**Total Files Created: 40+**

### Configuration (6 files)
- package.json
- vite.config.js
- tailwind.config.js
- postcss.config.js
- index.html
- .gitignore

### Components (9 files)
- Layout.jsx
- Sidebar.jsx
- StatCard.jsx
- ArticleTable.jsx
- ArticleForm.jsx
- Modal.jsx
- ArticleDetailModal.jsx
- SearchFilterBar.jsx
- StatusBadge.jsx

### Pages (8 files)
- Dashboard.jsx
- ArticleList.jsx
- OngoingArticles.jsx
- SubmissionTracker.jsx
- JournalTarget.jsx
- ReferenceLog.jsx
- BibTeXImport.jsx
- BackupRestore.jsx

### Utils (6 files)
- storage.js (IndexedDB management)
- articleUtils.js
- bibtexUtils.js
- sortUtils.js (new - table sorting)
- exportImport.js
- formatters.js

### Data (2 files)
- constants.js
- sampleData.js

### Core (3 files)
- App.jsx
- main.jsx
- index.css

### Documentation (4 files)
- README.md
- SETUP.md
- PROJECT_SUMMARY.md
- QUICKSTART.md (this file)

---

## 🎯 Main Features

| Feature | File | Status |
|---------|------|--------|
| Dashboard | Dashboard.jsx | ✅ Complete |
| Article List | ArticleList.jsx | ✅ Complete |
| Ongoing Articles | OngoingArticles.jsx | ✅ Complete |
| Submission Tracker | SubmissionTracker.jsx | ✅ Complete |
| Journal Target | JournalTarget.jsx | ✅ Complete |
| Reference Log | ReferenceLog.jsx | ✅ Complete |
| BibTeX Import | BibTeXImport.jsx | ✅ Complete |
| Backup & Restore | BackupRestore.jsx | ✅ Complete |

---

## ✨ New Features (Latest)

### Table Sorting
- Click column headers to sort (asc → desc → unsorted)
- Smart sorting for Priority, Status, and Dates
- Supported on all list pages

### Popup Forms
- Article, Journal, and Reference add/edit use popup modals
- Better UX with modal overlays
- Escape key to close

### Bug Fixes
- Fixed duplicate IDs during BibTeX import
- Improved sorting for special field types
- Better data validation

---

## 📊 What's Pre-loaded

### Sample Articles (3)
1. ART-001: Vision-Based Poultry Behavior Monitoring
2. ART-002: Sensor and Vision Fusion
3. ART-003: Optical Flow-Based Activity Scoring

### Sample Journal (1)
- Journal of Trends in Computer Science and Smart Technology

### Sample Reference (1)
- Deep Learning for Agricultural Applications

### Sample BibTeX (2)
- @article example
- @inproceedings example

---

## 💾 Keyboard Shortcuts

| Action | How |
|--------|-----|
| Navigate | Click sidebar items |
| Search | Type in search box |
| Filter | Use filter dropdowns |
| Add | Click "+ Add" buttons |
| Edit | Click "Edit" in rows |
| Delete | Click "Delete" in rows |
| Export | Backup & Restore → Export |
| Import | Backup & Restore → Import |

---

## 🎨 Navigation

**Sidebar Menu:**
1. 📊 Dashboard - Overview & statistics
2. 📄 Article List - Manage articles
3. ⏳ Ongoing Articles - Active articles
4. 📤 Submission Tracker - Submitted articles
5. 🎯 Journal Target - Target journals
6. 📚 Reference Log - References
7. 📋 BibTeX Import - Import BibTeX
8. 💾 Backup & Restore - Data management

---

## 🔧 Common Tasks

### Add an Article
1. Article List → "+ Add Article"
2. Fill form
3. Click "Add Article"

### Edit an Article
1. Article List → Click "Edit" on row
2. Update fields
3. Click "Update Article"

### Delete an Article
1. Article List → Click "Delete"
2. Click "Confirm?" to confirm
3. Article deleted

### Search Articles
1. Any list page → Type in search box
2. Results filter automatically

### Import from BibTeX
1. BibTeX Import → Paste or upload .bib
2. Click "Parse BibTeX"
3. Select entries
4. Click "Import Selected"

### Export Data
1. Backup & Restore → "Export JSON"
2. File downloads automatically

### Restore Data
1. Backup & Restore → "Import JSON"
2. Select backup file
3. Data restored

### Reset Data
1. Backup & Restore → "Reset Data"
2. Confirm deletion
3. All data cleared

---

## 📋 Article Fields

**Basic Info:**
- Article ID (auto)
- Title ⭐
- Research Topic
- Type
- Target Journal/Conference

**Submission Info:**
- Status (15 options)
- Priority (High/Medium/Low)
- Progress (0-100%)
- Planned Submission Date
- Actual Submission Date

**Journal Info:**
- Publisher
- Indexing
- Quartile/Rank
- APC/Fee
- Journal Link

**Publication Info:**
- Publication Year
- DOI
- Citation Key
- Final Decision

**Author Info:**
- Author Position
- Co-authors
- Supervisor/Advisor

**Notes:**
- Next Action
- Notes
- Funding Needed

---

## 🎯 Article Statuses (15 types)

**Active Statuses:**
- Idea
- Drafting
- Experiment
- Result Analysis
- Internal Review
- Ready to Submit
- Revision
- Resubmitted

**Submitted Statuses:**
- Submitted
- With Editor
- Under Review
- Accepted
- Rejected
- Published
- Withdrawn

---

## 📈 Dashboard Widgets

1. **Total Articles** - Count of all articles
2. **High Priority** - High priority count
3. **Medium Priority** - Medium priority count
4. **Low Priority** - Low priority count
5. **Status Distribution** - Count by each status
6. **Latest Articles** - 5 most recent articles

---

## 🔍 Search Capabilities

**Search in:**
- Article List: Title, Topic, Journal, DOI, Citation Key
- Ongoing Articles: Title, Topic, Task
- Submission Tracker: Title, Journal, DOI
- Journal Target: Name, Publisher, Indexing
- Reference Log: Title, Authors, Citation Key

---

## ⚙️ Settings & Configuration

**Can be customized:**
- Tailwind colors in `tailwind.config.js`
- App title in `App.jsx`
- Sample data in `data/sampleData.js`
- Constants in `data/constants.js`

---

## 📱 Browser Requirements

- Modern browser (Chrome, Firefox, Safari, Edge)
- LocalStorage enabled
- JavaScript enabled
- Responsive design (works on mobile)

---

## 💡 Tips & Tricks

1. **Regular Backups** - Export weekly
2. **Use Citation Keys** - For BibTeX references
3. **Keep Notes Updated** - Next Action field
4. **Track Progress** - Update progress % regularly
5. **Use Priorities** - Set to focus on important articles
6. **Set Deadlines** - Use planned submission dates
7. **Clean Up** - Delete old completed articles

---

## 🚨 Important Notes

1. **Data Storage** - Stored in browser LocalStorage only
2. **No Backend** - Everything is client-side
3. **Offline Mode** - Works without internet
4. **Backup System** - Use Export regularly
5. **Data Deletion** - Reset cannot be undone
6. **Browser Limit** - Usually 5-10MB storage

---

## 🔒 Data Privacy

- ✅ No data sent to servers
- ✅ No tracking
- ✅ No analytics
- ✅ Completely private
- ✅ All local storage

---

## 📞 Troubleshooting

**Port 5173 already in use?**
- Vite will use next available port
- Check terminal for correct URL

**npm install fails?**
```bash
npm cache clean --force
npm install
```

**No sample data?**
- Go to Backup & Restore
- Click "Reset Data"
- Refresh page

**Tailwind CSS not working?**
- Ensure `npm install` completed
- Restart dev server: `npm run dev`

---

## 📚 Documentation

- **README.md** - Feature overview
- **SETUP.md** - Installation guide
- **PROJECT_SUMMARY.md** - Detailed summary
- **QUICKSTART.md** - This file

---

## 🎉 You're All Set!

Everything is ready to use:
- ✅ All features implemented
- ✅ Sample data included
- ✅ Documentation complete
- ✅ Ready to run

Just run:
```bash
npm install && npm run dev
```

Happy researching! 🎓📚

---

**Version:** 1.0.0  
**Last Updated:** 2025  
**Status:** ✅ Production Ready
