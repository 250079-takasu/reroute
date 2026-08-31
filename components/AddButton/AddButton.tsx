"use client";

import Link from "next/link";
import styles from "./AddButton.module.css";

export default function AddButton() {
  return (
    <Link href="/schedule/new" className={styles.button}>
      ＋
    </Link>
  );
}