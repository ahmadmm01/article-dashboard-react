// Formatters and helpers
export const formatDate = (dateString) => {
  if (!dateString) return '-';
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  } catch {
    return dateString;
  }
};

export const formatDateISO = (dateString) => {
  if (!dateString) return '';
  return dateString.split('T')[0];
};

export const getStatusColor = (status) => {
  const colors = {
    'Idea': 'bg-gray-100 text-gray-800 border-gray-300',
    'Drafting': 'bg-blue-100 text-blue-800 border-blue-300',
    'Experiment': 'bg-yellow-100 text-yellow-800 border-yellow-300',
    'Result Analysis': 'bg-purple-100 text-purple-800 border-purple-300',
    'Internal Review': 'bg-indigo-100 text-indigo-800 border-indigo-300',
    'Ready to Submit': 'bg-green-100 text-green-800 border-green-300',
    'Submitted': 'bg-cyan-100 text-cyan-800 border-cyan-300',
    'With Editor': 'bg-orange-100 text-orange-800 border-orange-300',
    'Under Review': 'bg-amber-100 text-amber-800 border-amber-300',
    'Revision': 'bg-red-100 text-red-800 border-red-300',
    'Resubmitted': 'bg-teal-100 text-teal-800 border-teal-300',
    'Accepted': 'bg-green-100 text-green-800 border-green-300',
    'Rejected': 'bg-red-100 text-red-800 border-red-300',
    'Published': 'bg-emerald-100 text-emerald-800 border-emerald-300',
    'Withdrawn': 'bg-gray-100 text-gray-800 border-gray-300',
  };
  return colors[status] || 'bg-gray-100 text-gray-800 border-gray-300';
};

export const getPriorityColor = (priority) => {
  const colors = {
    'High': 'bg-red-100 text-red-800 border-red-300',
    'Medium': 'bg-yellow-100 text-yellow-800 border-yellow-300',
    'Low': 'bg-blue-100 text-blue-800 border-blue-300',
  };
  return colors[priority] || 'bg-gray-100 text-gray-800 border-gray-300';
};

export const truncateText = (text, length = 50) => {
  if (!text) return '';
  return text.length > length ? text.substring(0, length) + '...' : text;
};
