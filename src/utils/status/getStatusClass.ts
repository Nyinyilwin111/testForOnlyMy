export const getStatusClass = (status: string): string => {
  switch (status) {
    case 'Reading Request':
      return 'status-reading';
    case 'For Progress':
      return 'status-progress';
    case 'Resolved':
      return 'status-resolved';
    default:
      return '';
  }
};
