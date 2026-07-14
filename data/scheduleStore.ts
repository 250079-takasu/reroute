import { schedules, type Schedule } from "./scheduleData";

let scheduleStore: Record<number, Schedule[]> = structuredClone(schedules);

export function getSchedules() {
  return scheduleStore;
}

export function addSchedule(day: number, schedule: Schedule) {
  if (!scheduleStore[day]) {
    scheduleStore[day] = [];
  }

  scheduleStore[day].push(schedule);
}