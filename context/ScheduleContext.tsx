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
  deleteSchedule: (day: number, id: number) => void;

  // 予定を編集・日付変更する
  updateSchedule: (
    oldDay: number,
    newDay: number,
    schedule: Schedule
  ) => void;

  selectedDay: number;
  setSelectedDay: (day: number) => void;
};

const ScheduleContext =
  createContext<ScheduleContextType | null>(null);

export function ScheduleProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [schedules, setSchedules] =
    useState(initialSchedules);

  const [selectedDay, setSelectedDay] = useState(3);

  // 予定を追加
  function addSchedule(
    day: number,
    schedule: Schedule
  ) {
    setSchedules((prev) => ({
      ...prev,
      [day]: [
        ...(prev[day] ?? []),
        schedule,
      ],
    }));

    setSelectedDay(day);
  }

  // 予定を削除
  function deleteSchedule(
    day: number,
    id: number
  ) {
    setSchedules((prev) => ({
      ...prev,
      [day]: (prev[day] ?? []).filter(
        (schedule) => schedule.id !== id
      ),
    }));
  }

  // 予定を編集・日付変更
  function updateSchedule(
    oldDay: number,
    newDay: number,
    updatedSchedule: Schedule
  ) {
    setSchedules((prev) => {
      // 同じ日の場合
      if (oldDay === newDay) {
        return {
          ...prev,
          [oldDay]: (prev[oldDay] ?? []).map(
            (schedule) =>
              schedule.id === updatedSchedule.id
                ? updatedSchedule
                : schedule
          ),
        };
      }

      // 日付が変わる場合
      return {
        ...prev,

        // 元の日から削除
        [oldDay]: (prev[oldDay] ?? []).filter(
          (schedule) =>
            schedule.id !== updatedSchedule.id
        ),

        // 新しい日に追加
        [newDay]: [
          ...(prev[newDay] ?? []),
          updatedSchedule,
        ],
      };
    });

    // 移動先の日付を選択
    setSelectedDay(newDay);
  }

  return (
    <ScheduleContext.Provider
      value={{
        schedules,
        addSchedule,
        deleteSchedule,
        updateSchedule,

        selectedDay,
        setSelectedDay,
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