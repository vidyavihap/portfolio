export interface WorkPeriod {
  startMonth: string;
  endMonth: string | null;
}

export function getTotalExperienceMonths(
  periods: readonly WorkPeriod[],
  referenceDate = new Date()
): number {
  const months = new Set<number>();
  const currentMonth = referenceDate.getFullYear() * 12 + referenceDate.getMonth();

  for (const period of periods) {
    const firstMonth = toMonthIndex(period.startMonth);
    const lastMonth = Math.min(
      period.endMonth ? toMonthIndex(period.endMonth) : currentMonth,
      currentMonth
    );

    for (let month = firstMonth; month <= lastMonth; month++) {
      months.add(month);
    }
  }

  return months.size;
}

export function formatExperienceDuration(totalMonths: number): string {
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const yearLabel = years === 1 ? 'year' : 'years';
  const monthLabel = months === 1 ? 'month' : 'months';

  if (years === 0) {
    return `${months} ${monthLabel}`;
  }

  if (months === 0) {
    return `${years} ${yearLabel}`;
  }

  return `${years} ${yearLabel}, ${months} ${monthLabel}`;
}

function toMonthIndex(yearMonth: string): number {
  const [year, month] = yearMonth.split('-').map(Number);
  return year * 12 + month - 1;
}