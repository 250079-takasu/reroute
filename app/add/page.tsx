"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";
import { useSchedules } from "@/context/ScheduleContext";

export default function AddPage() {
  const [title, setTitle] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [place, setPlace] = useState("");

  const router = useRouter();
  const { addSchedule } = useSchedules();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    // 入力チェック
    if (!title || !startTime || !endTime || !place) {
      alert("すべて入力してください。");
      return;
    }

    addSchedule(3, {
      id: Date.now(),
      time: `${startTime}〜${endTime}`,
      title,
      subtitle: place,
      active: false,
    });

    router.push("/calendar");
  }

  return (
    <main className={styles.container}>
      <h1 className={styles.title}>予定を追加</h1>

      <form
        className={styles.form}
        onSubmit={handleSubmit}
      >
        <div className={styles.card}>
          <label className={styles.label}>
            タイトル
          </label>

          <input
            className={styles.input}
            type="text"
            placeholder="予定名を入力"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className={styles.card}>
          <div className={styles.timeRow}>
            <div className={styles.timeBox}>
              <label className={styles.label}>
                開始時間
              </label>

              <input
                className={styles.input}
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
              />
            </div>

            <div className={styles.timeBox}>
              <label className={styles.label}>
                終了時間
              </label>

              <input
                className={styles.input}
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className={styles.card}>
          <label className={styles.label}>
            場所
          </label>

          <input
            className={styles.input}
            type="text"
            placeholder="場所を入力"
            value={place}
            onChange={(e) => setPlace(e.target.value)}
          />
        </div>

        <button
          className={styles.button}
          type="submit"
        >
          保存する
        </button>
      </form>
    </main>
  );
}