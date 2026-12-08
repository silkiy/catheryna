export type BirthdayAccessState = "before" | "open" | "after" | "unavailable";

function startOfLocalDay(date: Date): Date {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);
  return start;
}

export function isSameCalendarDay(left: Date, right: Date): boolean {
  return (
    left.getFullYear() === right.getFullYear() &&
    left.getMonth() === right.getMonth() &&
    left.getDate() === right.getDate()
  );
}

export function getBirthdayAccessState(
  now: Date,
  targetDateValue: string
): BirthdayAccessState {
  if (!targetDateValue.trim() || Number.isNaN(now.getTime())) return "unavailable";

  const targetDate = new Date(targetDateValue);
  if (Number.isNaN(targetDate.getTime())) return "unavailable";
  if (isSameCalendarDay(now, targetDate)) return "open";

  const nowDay = startOfLocalDay(now);
  const targetDay = startOfLocalDay(targetDate);
  return nowDay.getTime() < targetDay.getTime() ? "before" : "after";
}

export function isBirthdayDay(now: Date, targetDateValue: string): boolean {
  return getBirthdayAccessState(now, targetDateValue) === "open";
}
