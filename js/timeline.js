// Number of campaign months, counting a started month as a whole one.
export function countMonths(start, end) {
  const [startYear, startMonth, startDay] = start.split('-').map(Number);
  const [endYear, endMonth, endDay] = end.split('-').map(Number);
  const months = (endYear - startYear) * 12 + (endMonth - startMonth);
  return Math.max(1, endDay > startDay ? months + 1 : months);
}

// Running totals: month 3 of 6 shows half of the final numbers.
export function buildTimeline({ prospects, leads, customers }, months) {
  return Array.from({ length: months }, (_, index) => {
    const month = index + 1;
    const reached = (total) => (total * month) / months;
    return {
      month,
      prospects: reached(prospects),
      leads: reached(leads),
      customers: reached(customers),
    };
  });
}
