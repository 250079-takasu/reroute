"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import styles from "../new/page.module.css";
import { useSchedules } from "@/context/ScheduleContext";
import type { Schedule } from "@/data/scheduleData";
import PhoneFrame from "@/components/PhoneFrame/PhoneFrame";

export default function EditPage() {
  const params = useParams();
  const router = useRouter();

  const {
    schedules,
    updateSchedule,
  } = useSchedules();

  const id = Number(params.id);

  // 編集する予定を探す
  const foundSchedule: Schedule | undefined =
    Object.values(schedules)
      .flat()
      .find(
        (schedule) => schedule.id === id
      );

  // 予定が見つからない場合
  if (!foundSchedule) {
    return (
      <PhoneFrame>
        <main className={styles.container}>
          <h1 className={styles.title}>
            予定が見つかりません
          </h1>

          <button
            className={styles.button}
            type="button"
            onClick={() =>
              router.push("/calendar")
            }
          >
            カレンダーへ戻る
          </button>
        </main>
      </PhoneFrame>
    );
  }

  // 編集する予定
  const currentSchedule = foundSchedule;

  // 現在の予定が入っている日付を探す
  const currentDay =
    Object.entries(schedules).find(
      ([, daySchedules]) =>
        daySchedules.some(
          (schedule) =>
            schedule.id === currentSchedule.id
        )
    )?.[0] ?? "3";

  const initialDay = Number(currentDay);

  // 時間を分解
  const timeParts =
    currentSchedule.time.split("〜");

  const initialStartTime =
    timeParts[0] ?? "";

  const initialEndTime =
    timeParts[1] ?? "";

  // 入力フォーム
  const [title, setTitle] = useState(
    currentSchedule.title
  );

  const [day, setDay] = useState(
    initialDay
  );

  const [startTime, setStartTime] =
    useState(initialStartTime);

  const [endTime, setEndTime] =
    useState(initialEndTime);

  const [place, setPlace] = useState(
    currentSchedule.subtitle
  );

  function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    // 入力チェック
    if (
      !title ||
      !startTime ||
      !endTime ||
      !place
    ) {
      alert("すべて入力してください。");
      return;
    }

    // 予定を更新
    updateSchedule(
      initialDay,
      day,
      {
        id: currentSchedule.id,
        time: `${startTime}〜${endTime}`,
        title: title,
        subtitle: place,
        active: currentSchedule.active,
      }
    );

    alert("予定を更新しました！");

    router.push("/calendar");
  }

  return (
    <PhoneFrame>
      <main className={styles.container}>
        <h1 className={styles.title}>
          予定を編集
        </h1>

        <form
          className={styles.form}
          onSubmit={handleSubmit}
        >
          {/* タイトル */}
          <div className={styles.card}>
            <label className={styles.label}>
              タイトル
            </label>

            <input
              className={styles.input}
              type="text"
              placeholder="予定名を入力"
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
            />
          </div>

          {/* 日付 */}
          <div className={styles.card}>
            <label className={styles.label}>
              日付
            </label>

            <select
              className={styles.input}
              value={day}
              onChange={(e) =>
                setDay(
                  Number(e.target.value)
                )
              }
            >
              {Array.from(
                { length: 31 },
                (_, index) => {
                  const dayNumber =
                    index + 1;

                  return (
                    <option
                      key={dayNumber}
                      value={dayNumber}
                    >
                      7月{dayNumber}日
                    </option>
                  );
                }
              )}
            </select>
          </div>

          {/* 開始・終了時間 */}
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
                  onChange={(e) =>
                    setStartTime(
                      e.target.value
                    )
                  }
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
                  onChange={(e) =>
                    setEndTime(
                      e.target.value
                    )
                  }
                />
              </div>
            </div>
          </div>

          {/* 場所 */}
          <div className={styles.card}>
            <label className={styles.label}>
              場所
            </label>

            <input
              className={styles.input}
              type="text"
              placeholder="場所を入力"
              value={place}
              onChange={(e) =>
                setPlace(e.target.value)
              }
            />
          </div>

          {/* 更新ボタン */}
          <button
            className={styles.button}
            type="submit"
          >
            更新する
          </button>
        </form>
      </main>
    </PhoneFrame>
  );
}