"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

import {
  schedules as initialSchedules,
  type Schedule,
} from "@/data/scheduleData";

type ScheduleContextType = {
  schedules: Record<number, Schedule[]>;
  addSchedule: (day: number, schedule: Schedule) => void;
};

const ScheduleContext = createContext<ScheduleContextType | null>(null);

export function ScheduleProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [schedules, setSchedules] = useState(initialSchedules);

  function addSchedule(day: number, schedule: Schedule) {
    setSchedules((prev) => ({
      ...prev,
      [day]: [...(prev[day] ?? []), schedule],
    }));
  }

  return (
    <ScheduleContext.Provider
      value={{
        schedules,
        addSchedule,
      }}
    >
      {children}
    </ScheduleContext.Provider>
  );
}

export function useSchedules() {
  const context = useContext(ScheduleContext);

  if (!context) {
    throw new Error(
      "useSchedules must be used inside ScheduleProvider"
    );
  }

  return context;
}