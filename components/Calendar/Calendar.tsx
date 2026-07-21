"use client";

import { useState } from "react";
import styles from "./Calendar.module.css";
import { generateCalendar } from "./calendarUtils";
import { useSchedules } from "@/context/ScheduleContext";
import type { Schedule } from "@/data/scheduleData";

export default function Calendar() {
  const { schedules } = useSchedules();

  const days = generateCalendar(2026, 6);
  const weekDays = ["日", "月", "火", "水", "木", "金", "土"];

  const [selectedDay, setSelectedDay] = useState(3);

  const daySchedules = schedules[selectedDay] ?? [];
  const scheduleDays = Object.keys(schedules).map(Number);

  return (
    <main className={styles.container}>
      <h2 className={styles.title}>2026年7月</h2>

      <section className={styles.calendarCard}>
        <div className={styles.weekHeader}>
          {weekDays.map((day) => (
            <div key={day} className={styles.weekDay}>
              {day}
            </div>
          ))}
        </div>

        <div className={styles.grid}>
          {days.map((day, index) => (
            <button
              key={index}
              type="button"
              className={`${styles.day} ${
                day === selectedDay ? styles.today : ""
              }`}
              onClick={() => {
                if (day !== null) {
                  setSelectedDay(day);
                }
              }}
            >
              <span>{day}</span>

              {scheduleDays.includes(day ?? -1) && (
                <div className={styles.dot}></div>
              )}
            </button>
          ))}
        </div>
      </section>

      <section className={styles.scheduleCard}>
        <h3>7月{selectedDay}日の予定</h3>

        <div className={styles.scheduleList}>
          {daySchedules.length > 0 ? (
            daySchedules.map((schedule: Schedule) => (
              <div
                key={schedule.id}
                className={styles.scheduleItem}
              >
                <span>{schedule.time}</span>
                <span>{schedule.title}</span>
              </div>
            ))
          ) : (
            <p>予定はありません。</p>
          )}
        </div>
      </section>
    </main>
  );
}