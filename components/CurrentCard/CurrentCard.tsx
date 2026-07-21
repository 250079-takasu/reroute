"use client";

import { useState } from "react";
import styles from "./CurrentCard.module.css";
import { currentScheduleId } from "../../data/currentSchedule";
import { createSuggestion } from "../AI/suggestion";
import { useSchedules } from "@/context/ScheduleContext";

export default function CurrentCard() {
  const [suggestion, setSuggestion] = useState("");

  const { schedules } = useSchedules();

  // 今日の予定（今は7月3日で固定）
  const todaySchedules = schedules[3] ?? [];

  // 予定がない場合
  if (todaySchedules.length === 0) {
    return (
      <section className={styles.current}>
        <h2>現在の予定</h2>
        <p>予定がありません。</p>
      </section>
    );
  }

  // 現在の予定
  const currentSchedule =
    todaySchedules.find(
      (schedule) => schedule.id === currentScheduleId
    ) ?? todaySchedules[0];

  // 現在の予定の位置
  const currentIndex = todaySchedules.findIndex(
    (schedule) => schedule.id === currentScheduleId
  );

  // 次の予定
  const nextSchedule =
    currentIndex >= 0
      ? todaySchedules[currentIndex + 1]
      : undefined;

  return (
    <section className={styles.current}>
      <div className={styles.cardHeader}>
        <p className={styles.cardTitle}>
          現在の予定
        </p>

        <span className={styles.status}>
          {currentSchedule.active ? "進行中" : "予定"}
        </span>
      </div>

      <h2 className={styles.title}>
        {currentSchedule.title}
      </h2>

      <p className={styles.time}>
        {currentSchedule.time}
      </p>

      <div className={styles.progress}>
        <div className={styles.progressBar}></div>
      </div>

      <p className={styles.remain}>
        {currentSchedule.subtitle}
      </p>

      <div className={styles.actions}>
        <button
          className={`${styles.actionButton} ${styles.early}`}
          onClick={() =>
            setSuggestion(
              createSuggestion("early", currentSchedule, nextSchedule)
            )
          }
        >
          🟢 早く終わった
        </button>

        <button
          className={`${styles.actionButton} ${styles.late}`}
          onClick={() =>
            setSuggestion(
              createSuggestion("late", currentSchedule, nextSchedule)
            )
          }
        >
          🟠 少し遅れそう
        </button>

        <button
          className={`${styles.actionButton} ${styles.delay}`}
          onClick={() =>
            setSuggestion(
              createSuggestion("delay", currentSchedule, nextSchedule)
            )
          }
        >
          🔴 大幅に遅れそう
        </button>
      </div>

      {suggestion && (
        <div className={styles.aiCard}>
          <h3>🤖 AIからの提案</h3>

          <p className={styles.aiText}>
            {suggestion}
          </p>
        </div>
      )}
    </section>
  );
}