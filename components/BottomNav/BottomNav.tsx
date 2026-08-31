"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./BottomNav.module.css";

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className={styles.nav}>
      <Link
        href="/"
        className={`${styles.item} ${
          pathname === "/" ? styles.active : ""
        }`}
      >
        <span className={styles.icon}>⌂</span>
        <span>ホーム</span>
      </Link>

      <Link
        href="/calendar"
        className={`${styles.item} ${
          pathname === "/calendar"
            ? styles.active
            : ""
        }`}
      >
        <span className={styles.icon}>▣</span>
        <span>カレンダー</span>
      </Link>

      <Link
        href="/schedule/new"
        className={`${styles.item} ${
          pathname === "/schedule/new"
            ? styles.active
            : ""
        }`}
      >
        <span className={styles.icon}>＋</span>
        <span>追加</span>
      </Link>
    </nav>
  );
}