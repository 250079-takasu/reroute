import styles from "./CurrentCard.module.css";

export default function CurrentCard() {
  return (
    <section className={styles.current}>
      <div className={styles.cardHeader}>
        <p className={styles.cardTitle}>
          現在の予定
        </p>

        <span className={styles.status}>
          進行中
        </span>
      </div>

      <h2 className={styles.title}>
        Webプログラミング
      </h2>

      <p className={styles.time}>
        10:40〜12:10
      </p>

      <div className={styles.progress}>
        <div className={styles.progressBar}></div>
      </div>

      <p className={styles.remain}>
        残り45分
      </p>
    </section>
  );
}