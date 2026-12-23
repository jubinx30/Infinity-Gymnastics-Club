import { DAYS_OF_WEEK, WEEKLY_SCHEDULE } from '../data/schedule';

export async function fetchWeeklySchedule() {
  return {
    days: DAYS_OF_WEEK,
    schedule: WEEKLY_SCHEDULE,
  };
}
