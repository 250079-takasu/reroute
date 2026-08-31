import styles from "./PhoneFrame.module.css";
import BottomNav from "@/components/BottomNav/BottomNav";

type PhoneFrameProps = {
  children: React.ReactNode;
};

export default function PhoneFrame({
  children,
}: PhoneFrameProps) {
  return (
    <div className={styles.phone}>
      <div className={styles.content}>
        {children}
      </div>

      <BottomNav />
    </div>
  );
}