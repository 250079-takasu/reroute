import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <p className={styles.date}>7月3日(木)</p>

      <h1 className={styles.title}>
        今日のスケジュール
      </h1>

      <p className={styles.welcome}>
        おはようございます ☀
      </p>
    </header>
  );
}