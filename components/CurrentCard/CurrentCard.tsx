"use client";

import { useState } from "react";
import styles from "./CurrentCard.module.css";
import { currentScheduleId } from "../../data/currentSchedule";
import { createSuggestion } from "../AI/suggestion";
import { useSchedules } from "@/context/ScheduleContext";

export default function CurrentCard() {
  const [suggestion, setSuggestion] = useState("");
  const [selectedDelay, setSelectedDelay] =
    useState<number | null>(null);
  const [selectedEarly, setSelectedEarly] =
    useState<number | null>(null);

  const [mode, setMode] = useState<
    "none" | "early" | "late"
  >("none");

  const [hasImpact, setHasImpact] =
    useState(false);

  const [showReroute, setShowReroute] =
    useState(false);

  const {
    schedules,
    rerouteSchedules,
  } = useSchedules();

  // 今日の予定
  const todaySchedules =
    schedules[3] ?? [];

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
      (schedule) =>
        schedule.id === currentScheduleId
    ) ?? todaySchedules[0];

  // 現在の予定の位置
  const currentIndex =
    todaySchedules.findIndex(
      (schedule) =>
        schedule.id === currentScheduleId
    );

  // 次の予定
  const nextSchedule =
    currentIndex >= 0
      ? todaySchedules[currentIndex + 1]
      : undefined;

  // 時刻を「分」に変換する
  function timeToMinutes(
    time: string
  ) {
    const timePart =
      time.split("〜")[0];

    const [hours, minutes] =
      timePart
        .split(":")
        .map(Number);

    return hours * 60 + minutes;
  }

  // 「早く終わった」を押したとき
  function handleEarlyClick() {
    setMode("early");

    setSelectedEarly(null);
    setSelectedDelay(null);

    setSuggestion("");
    setHasImpact(false);
    setShowReroute(false);
  }

  // 「少し遅れそう」を押したとき
  function handleLateClick() {
    setMode("late");

    setSelectedDelay(null);
    setSelectedEarly(null);

    setSuggestion("");
    setHasImpact(false);
    setShowReroute(false);
  }

  // 早く終わった時間を選択
  function handleEarlySelect(
    minutes: number
  ) {
    setSelectedEarly(minutes);
    setShowReroute(false);

    // 次の予定がない場合
    if (!nextSchedule) {
      setHasImpact(false);

      setSuggestion(
        `${minutes}分早く終わりました！\n\n今日はこの後の予定はありません。\n\nお疲れさまでした😊`
      );

      return;
    }

    // 現在の予定の終了時間を取得
    function getEndTime(time: string) {
      const timePart = time.split("〜")[1];

      // 「〜」がない古いデータの場合は開始時間を使う
      if (!timePart) {
        return time.split("〜")[0];
      }

      return timePart;
    }

    const currentEndTime =
      timeToMinutes(
        getEndTime(currentSchedule.time)
      );

    // 次の予定の開始時間
    const nextStartTime =
      timeToMinutes(
        nextSchedule.time
      );

    // 早く終わった後の実際の終了時間
    const actualEndTime =
      currentEndTime - minutes;

    // 次の予定まで空く時間
    const freeTime =
      nextStartTime - actualEndTime;

    setHasImpact(false);

    setSuggestion(
      `${minutes}分早く終わりました！\n\n` +
        `次の「${nextSchedule.title}」まで約${freeTime}分あります。\n\n` +
        `次の予定まで少し余裕があります。`
    );
  }

  // 遅れ時間を選択したとき
  function handleDelaySelect(
    minutes: number
  ) {
    setSelectedDelay(minutes);
    setShowReroute(false);

    // 次の予定がない場合
    if (!nextSchedule) {
      setHasImpact(false);

      const baseSuggestion =
        createSuggestion(
          "late",
          currentSchedule,
          nextSchedule
        );

      setSuggestion(
        `${minutes}分遅れそうです。\n\n${baseSuggestion}`
      );

      return;
    }

    // 現在の予定の開始時間
    const currentTime =
      timeToMinutes(
        currentSchedule.time
      );

    // 次の予定の開始時間
    const nextTime =
      timeToMinutes(
        nextSchedule.time
      );

    // 現在の予定が遅れた後の時間
    const delayedTime =
      currentTime + minutes;

    // 次の予定までの残り時間
    const remainingTime =
      nextTime - delayedTime;

    // 30分以下なら影響あり
    const impact =
      remainingTime <= 30;

    setHasImpact(impact);

    const baseSuggestion =
      createSuggestion(
        "late",
        currentSchedule,
        nextSchedule
      );

    let impactMessage = "";

    if (impact) {
      impactMessage =
        `⚠️ 次の「${nextSchedule.title}」に影響する可能性があります。\n\n${Math.abs(
          remainingTime
        )}分の遅れが発生する計算です。`;
    } else {
      impactMessage =
        `✅ 次の「${nextSchedule.title}」には、まだ約${remainingTime}分の余裕があります。\n\n現時点では次の予定への影響はなさそうです。`;
    }

    setSuggestion(
      `${minutes}分遅れそうです。\n\n${impactMessage}`
    );
  }

  // リルートボタンを押したとき
  function handleReroute() {
    setShowReroute(true);
  }

  return (
    <section className={styles.current}>
      <div className={styles.cardHeader}>
        <p className={styles.cardTitle}>
          現在の予定
        </p>

        <span className={styles.status}>
          {currentSchedule.active
            ? "進行中"
            : "予定"}
        </span>
      </div>

      <h2 className={styles.title}>
        {currentSchedule.title}
      </h2>

      <p className={styles.time}>
        {currentSchedule.time}
      </p>

      <div className={styles.progress}>
        <div
          className={styles.progressBar}
        ></div>
      </div>

      <p className={styles.remain}>
        {currentSchedule.subtitle}
      </p>

      {/* 行動ボタン */}
      <div className={styles.actions}>
        <button
          type="button"
          className={`${styles.actionButton} ${styles.early}`}
          onClick={handleEarlyClick}
        >
          🟢 早く終わった
        </button>

        <button
          type="button"
          className={`${styles.actionButton} ${styles.late}`}
          onClick={handleLateClick}
        >
          🟠 少し遅れそう
        </button>
      </div>

      {/* 早く終わった時間の選択 */}
      {mode === "early" &&
        selectedEarly === null &&
        suggestion === "" && (
          <div
            className={styles.delaySelect}
          >
            <h3>
              どのくらい早く終わりましたか？
            </h3>

            <div
              className={
                styles.delayButtons
              }
            >
              <button
                type="button"
                onClick={() =>
                  handleEarlySelect(15)
                }
              >
                15分
              </button>

              <button
                type="button"
                onClick={() =>
                  handleEarlySelect(30)
                }
              >
                30分
              </button>

              <button
                type="button"
                onClick={() =>
                  handleEarlySelect(60)
                }
              >
                60分
              </button>
            </div>
          </div>
        )}

      {/* 遅れ時間の選択 */}
      {mode === "late" &&
        selectedDelay === null &&
        suggestion === "" && (
          <div
            className={styles.delaySelect}
          >
            <h3>
              どのくらい遅れそうですか？
            </h3>

            <div
              className={
                styles.delayButtons
              }
            >
              <button
                type="button"
                onClick={() =>
                  handleDelaySelect(15)
                }
              >
                15分
              </button>

              <button
                type="button"
                onClick={() =>
                  handleDelaySelect(30)
                }
              >
                30分
              </button>

              <button
                type="button"
                onClick={() =>
                  handleDelaySelect(60)
                }
              >
                60分
              </button>
            </div>
          </div>
        )}

      {/* AIからの提案 */}
      {suggestion && (
        <div className={styles.aiCard}>
          <h3>
            🤖 AIからの提案
          </h3>

          <p
            className={styles.aiText}
          >
            {suggestion}
          </p>

          {/* 遅れによる影響がある場合だけ */}
          {hasImpact &&
            mode === "late" &&
            !showReroute && (
              <button
                type="button"
                className={
                  styles.rerouteButton
                }
                onClick={handleReroute}
              >
                予定をリルートする
              </button>
            )}
        </div>
      )}

      {/* リルート案 */}
      {showReroute &&
        nextSchedule &&
        mode === "late" && (
          <div
            className={
              styles.rerouteCard
            }
          >
            <h3>
              🔄 リルート案
            </h3>

            <p>
              「
              {currentSchedule.title}
              」が
              {selectedDelay}分遅れた場合、
              次の「
              {nextSchedule.title}
              」に影響する可能性があります。
            </p>

            <div
              className={
                styles.rerouteOption
              }
            >
              <strong>
                おすすめ
              </strong>

              <p>
                後ろの予定を
                {selectedDelay}分ずらす
              </p>
            </div>

            <button
              type="button"
              className={
                styles.applyButton
              }
              onClick={() => {
                if (
                  selectedDelay === null ||
                  currentIndex < 0
                ) {
                  return;
                }

                rerouteSchedules(
                  3,
                  currentIndex,
                  selectedDelay
                );

                alert(
                  `${selectedDelay}分、予定をリルートしました！`
                );

                setShowReroute(false);
                setSuggestion("");
                setSelectedDelay(null);
                setMode("none");
              }}
            >
              この案を適用する
            </button>
          </div>
        )}
    </section>
  );
}