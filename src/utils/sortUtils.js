/**
 * Sorting utilities for table data
 */

const priorityOrder = { 'High': 3, 'Medium': 2, 'Low': 1 };
const statusOrder = {
  'Idea': 1, 'Drafting': 2, 'Experiment': 3, 'Result Analysis': 4, 'Internal Review': 5,
  'Ready to Submit': 6, 'Submitted': 7, 'With Editor': 8, 'Under Review': 9, 'Revision': 10,
  'Resubmitted': 11, 'Accepted': 12, 'Rejected': 13, 'Published': 14, 'Withdrawn': 15
};

/**
 * Compare values for sorting
 * @param {*} a - First value
 * @param {*} b - Second value
 * @param {string} key - Field key for context-aware sorting
 * @returns {number} - Sort order
 */
const compareValues = (a, b, key = null) => {
  if (a === null || a === undefined) return 1;
  if (b === null || b === undefined) return -1;

  // Priority field special handling
  if (key === 'priority') {
    const aOrder = priorityOrder[a] ?? 0;
    const bOrder = priorityOrder[b] ?? 0;
    return aOrder - bOrder;
  }

  // Status field special handling
  if (key === 'status') {
    const aOrder = statusOrder[a] ?? 0;
    const bOrder = statusOrder[b] ?? 0;
    return aOrder - bOrder;
  }

  // Date field detection
  if (key && (key.includes('Date') || key.includes('Updated') || key === 'lastUpdated')) {
    const aDate = new Date(a);
    const bDate = new Date(b);
    if (!isNaN(aDate.getTime()) && !isNaN(bDate.getTime())) {
      return aDate.getTime() - bDate.getTime();
    }
  }

  // Number comparison
  if (typeof a === 'number' && typeof b === 'number') {
    return a - b;
  }

  // Try parsing as number
  const aNum = Number.parseFloat(a);
  const bNum = Number.parseFloat(b);
  if (!isNaN(aNum) && !isNaN(bNum) && String(a).match(/^\d+(\.\d+)?$/) && String(b).match(/^\d+(\.\d+)?$/)) {
    return aNum - bNum;
  }

  // String comparison
  return String(a).toLowerCase().localeCompare(String(b).toLowerCase());
};

/**
 * Sort array of objects by a specific key
 * @param {Array} items - Array to sort
 * @param {string} sortKey - Key to sort by
 * @param {string} sortDirection - 'asc', 'desc', or null
 * @returns {Array} - Sorted array
 */
export const sortData = (items, sortKey, sortDirection) => {
  if (!sortKey || !sortDirection) {
    return items;
  }

  const sorted = [...items].sort((a, b) => {
    const comparison = compareValues(a[sortKey], b[sortKey], sortKey);
    return sortDirection === 'asc' ? comparison : -comparison;
  });

  return sorted;
};

/**
 * Get next sort direction
 * @param {string} currentDirection - Current sort direction
 * @returns {string|null} - Next direction: 'asc', 'desc', or null
 */
export const getNextSortDirection = (currentDirection) => {
  if (!currentDirection) return 'asc';
  if (currentDirection === 'asc') return 'desc';
  return null;
};

/**
 * Get sort indicator symbol
 * @param {string} sortDirection - Sort direction
 * @returns {string} - Symbol to display
 */
export const getSortIndicator = (sortDirection) => {
  if (sortDirection === 'asc') return ' ↑';
  if (sortDirection === 'desc') return ' ↓';
  return '';
};
