export function isChristmasSeason(date) {
  const month = date.getMonth();
  return month === 11 || (month === 0 && date.getDate() <= 14);
}
