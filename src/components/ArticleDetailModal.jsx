import { formatDate } from '../utils/formatters';

const fieldGroups = [
  {
    title: 'Basic Info',
    fields: [
      ['id', 'Article ID'],
      ['title', 'Article Title'],
      ['topic', 'Research Topic'],
      ['type', 'Article Type'],
      ['journal', 'Target Journal/Conference'],
      ['publisher', 'Publisher'],
    ],
  },
  {
    title: 'Progress & Status',
    fields: [
      ['status', 'Current Status'],
      ['priority', 'Priority'],
      ['progress', 'Progress (%)'],
      ['nextAction', 'Next Action'],
      ['finalDecision', 'Final Decision'],
      ['sourceType', 'Source Type'],
    ],
  },
  {
    title: 'Publication & Submission',
    fields: [
      ['indexing', 'Indexing'],
      ['quartile', 'Quartile/Rank'],
      ['authorPosition', 'Author Position'],
      ['submissionDeadline', 'Submission Deadline'],
      ['plannedSubmissionDate', 'Planned Submission Date'],
      ['actualSubmissionDate', 'Actual Submission Date'],
      ['publicationYear', 'Publication Year'],
      ['doi', 'DOI'],
      ['citationKey', 'Citation Key'],
    ],
  },
  {
    title: 'Collaboration & Links',
    fields: [
      ['coauthors', 'Co-authors'],
      ['supervisor', 'Supervisor/Advisor'],
      ['manuscriptLink', 'Manuscript Link'],
      ['journalLink', 'Journal Link'],
      ['submissionPortalLink', 'Submission Portal Link'],
      ['apc', 'APC/Fee'],
      ['fundingNeeded', 'Funding Needed'],
    ],
  },
  {
    title: 'Notes',
    fields: [
      ['notes', 'Notes'],
      ['lastUpdated', 'Last Updated'],
      ['createdAt', 'Created At'],
    ],
  },
];

const displayValue = (article, key) => {
  const value = article?.[key];

  if (value === true) return 'Yes';
  if (value === false) return 'No';
  if (key === 'lastUpdated' || key === 'createdAt' || key === 'plannedSubmissionDate' || key === 'actualSubmissionDate' || key === 'submissionDeadline') {
    return value ? formatDate(value) : '-';
  }
  if (key === 'progress' && value !== undefined && value !== null && value !== '') {
    return `${value}%`;
  }
  return value || '-';
};

export default function ArticleDetailModal({ article, onClose }) {
  if (!article) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close article detail"
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-5xl max-h-[90vh] overflow-hidden rounded-2xl bg-white shadow-2xl border border-slate-200">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-5 bg-slate-50">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Article Detail</p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">{article.title || 'Untitled Article'}</h2>
            <p className="mt-2 text-sm text-slate-600">{article.id} · {article.type || 'Unknown type'}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            Close
          </button>
        </div>

        <div className="max-h-[calc(90vh-88px)] overflow-y-auto px-6 py-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {fieldGroups.map((group) => (
              <section key={group.title} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">{group.title}</h3>
                <div className="mt-4 space-y-3">
                  {group.fields.map(([key, label]) => (
                    <div key={key} className="grid grid-cols-1 gap-1 border-b border-dashed border-slate-100 pb-3 last:border-b-0 last:pb-0 sm:grid-cols-[170px_1fr] sm:gap-4">
                      <span className="text-sm font-medium text-slate-500">{label}</span>
                      <span className="break-words text-sm text-slate-900">{displayValue(article, key)}</span>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
