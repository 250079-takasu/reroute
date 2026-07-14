import styles from "./Timeline.module.css";
import { schedules } from "./scheduleData";

export default function Timeline() {
  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <h3 className={styles.title}>今日のタイムライン</h3>

        <span className={styles.count}>
          {schedules.length}件
        </span>
      </div>

      <div className={styles.list}>
        {schedules.map((schedule) => (
          <div key={schedule.id} className={styles.item}>
            <div className={styles.time}>
              {schedule.time}
            </div>

            <div
              className={`${styles.dot} ${
                schedule.active ? styles.activeDot : ""
              }`}
            />

            <div
              className={`${styles.card} ${
                schedule.active ? styles.activeCard : ""
              }`}
            >
              <h4
                className={`${styles.cardTitle} ${
                  schedule.active ? styles.activeTitle : ""
                }`}
              >
                {schedule.title}
              </h4>

              <p className={styles.subtitle}>
                {schedule.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}