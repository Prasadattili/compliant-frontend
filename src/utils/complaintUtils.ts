export const generateComplaintId = (category: string): string => {
  const year = new Date().getFullYear();
  const randomNum = Math.floor(Math.random() * 9999).toString().padStart(4, '0');
  return `${category}-${year}-KIET-${randomNum}`;
};

export const formatTimeAgo = (date: Date): string => {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMinutes = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays > 0) {
    return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
  } else if (diffHours > 0) {
    return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
  } else if (diffMinutes > 0) {
    return `${diffMinutes} minute${diffMinutes > 1 ? 's' : ''} ago`;
  } else {
    return 'Just now';
  }
};

export const getCategoryDisplayName = (category: string): string => {
  const displayNames: Record<string, string> = {
    LAB: 'Laboratory Equipment',
    FACULTY: 'Faculty Issues',
    INTERNET: 'Internet/WiFi',
    LIBRARY: 'Library Systems',
    HOSTEL: 'Hostel Maintenance',
    OTHER: 'Other Issues',
  };
  return displayNames[category] || category;
};

export const getStatusPriority = (status: string): number => {
  const priorities: Record<string, number> = {
    'Escalated': 4,
    'Pending': 3,
    'In Review': 2,
    'Resolved': 1,
  };
  return priorities[status] || 0;
};