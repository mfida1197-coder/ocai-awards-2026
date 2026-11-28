const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
});

export function formatDate(isoDate) {
  return dateFormatter.format(new Date(isoDate));
}
