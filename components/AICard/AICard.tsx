import styles from "./AICard.module.css";

export default function AICard() {
  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <span className={styles.icon}>✨</span>

        <h3>AIからの提案</h3>
      </div>

      <h2 className={styles.title}>
        20分空きました！
      </h2>

      <p className={styles.message}>
        図書館で課題を進めると、
        次の授業まで効率よく時間を使えます。
      </p>

      <ul className={styles.reasonList}>
        <li className={styles.reason}>✔ 移動不要</li>
        <li className={styles.reason}>✔ 締切まで2日</li>
        <li className={styles.reason}>✔ 次の予定まで20分</li>
      </ul>

      <button className={styles.button}>
        AIの提案を採用
      </button>
    </section>
  );
}