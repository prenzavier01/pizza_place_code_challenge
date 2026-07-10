export function dateDiff(startDate: string, endDate: string) {
  const date1 = new Date(endDate);
  const date2 = new Date(startDate);
  const diff = date1.getTime() - date2.getTime();
  const diffDays = Math.floor(diff / (1000 * 3600 * 24));
  return diffDays;
}