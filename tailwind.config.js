/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        status: {
          idea: '#6B7280',
          drafting: '#3B82F6',
          experiment: '#FBBF24',
          analysis: '#A855F7',
          review: '#4F46E5',
          ready: '#10B981',
          submitted: '#06B6D4',
          editor: '#F97316',
          under: '#F59E0B',
          revision: '#EF4444',
          resubmitted: '#14B8A6',
          accepted: '#10B981',
          rejected: '#DC2626',
          published: '#059669',
          withdrawn: '#9CA3AF',
        }
      }
    },
  },
  plugins: [],
}
