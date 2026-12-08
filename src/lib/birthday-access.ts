export type BirthdayAccessState = "before" | "open" | "after" | "unavailable";

export interface CountdownTimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const emptyCountdown: CountdownTimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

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

export function getCountdownTimeLeft(
  targetDateValue: string,
  now: Date
): CountdownTimeLeft {
  if (!targetDateValue.trim() || Number.isNaN(now.getTime())) return { ...emptyCountdown };

  const target = new Date(targetDateValue);
  if (Number.isNaN(target.getTime())) return { ...emptyCountdown };

  const difference = target.getTime() - now.getTime();
  if (difference <= 0) return { ...emptyCountdown };

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / 1000 / 60) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}
