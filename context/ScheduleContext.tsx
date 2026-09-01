"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

import {
  schedules as initialSchedules,
  type Schedule,
} from "@/data/scheduleData";

type ScheduleContextType = {
  schedules: Record<number, Schedule[]>;

  addSchedule: (
    day: number,
    schedule: Schedule
  ) => void;

  deleteSchedule: (
    day: number,
    id: number
  ) => void;

  updateSchedule: (
    oldDay: number,
    newDay: number,
    schedule: Schedule
  ) => void;

  rerouteSchedules: (
    day: number,
    startIndex: number,
    delayMinutes: number
  ) => void;

  selectedDay: number;
  setSelectedDay: (day: number) => void;
};

const ScheduleContext =
  createContext<ScheduleContextType | null>(null);

const STORAGE_KEY = "reroute-schedules";

export function ScheduleProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [schedules, setSchedules] =
    useState<Record<number, Schedule[]>>(
      initialSchedules
    );

  const [selectedDay, setSelectedDay] =
    useState(3);

  // ブラウザに保存されている予定を読み込む
  useEffect(() => {
    const savedSchedules =
      localStorage.getItem(STORAGE_KEY);

    if (savedSchedules) {
      try {
        setSchedules(
          JSON.parse(savedSchedules)
        );
      } catch {
        console.log(
          "保存された予定データを読み込めませんでした。"
        );
      }
    }
  }, []);

  // 予定が変更されたらブラウザに保存する
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(schedules)
    );
  }, [schedules]);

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
        (schedule) =>
          schedule.id !== id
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
          [oldDay]: (
            prev[oldDay] ?? []
          ).map(
            (schedule) =>
              schedule.id ===
              updatedSchedule.id
                ? updatedSchedule
                : schedule
          ),
        };
      }

      // 日付が変わる場合
      return {
        ...prev,

        [oldDay]: (
          prev[oldDay] ?? []
        ).filter(
          (schedule) =>
            schedule.id !==
            updatedSchedule.id
        ),

        [newDay]: [
          ...(prev[newDay] ?? []),
          updatedSchedule,
        ],
      };
    });

    setSelectedDay(newDay);
  }

  // 予定をリルートする
  function rerouteSchedules(
    day: number,
    startIndex: number,
    delayMinutes: number
  ) {
    setSchedules((prev) => {
      const daySchedules =
        prev[day] ?? [];

      const updatedSchedules =
        daySchedules.map(
          (schedule, index) => {
            // 現在の予定までは変更しない
            if (index <= startIndex) {
              return schedule;
            }

            // 開始時間を取得
            const timePart =
              schedule.time.split("〜")[0];

            const [hours, minutes] =
              timePart
                .split(":")
                .map(Number);

            // 分に変換して遅れ時間を追加
            const totalMinutes =
              hours * 60 +
              minutes +
              delayMinutes;

            const newHours =
              Math.floor(
                totalMinutes / 60
              ) % 24;

            const newMinutes =
              totalMinutes % 60;

            const newTime =
              `${String(newHours).padStart(
                2,
                "0"
              )}:${String(
                newMinutes
              ).padStart(2, "0")}`;

            return {
              ...schedule,
              time: newTime,
            };
          }
        );

      return {
        ...prev,
        [day]: updatedSchedules,
      };
    });

    setSelectedDay(day);
  }

  return (
    <ScheduleContext.Provider
      value={{
        schedules,
        addSchedule,
        deleteSchedule,
        updateSchedule,
        rerouteSchedules,

        selectedDay,
        setSelectedDay,
      }}
    >
      {children}
    </ScheduleContext.Provider>
  );
}

export function useSchedules() {
  const context =
    useContext(ScheduleContext);

  if (!context) {
    throw new Error(
      "useSchedules must be used inside ScheduleProvider"
    );
  }

  return context;
}