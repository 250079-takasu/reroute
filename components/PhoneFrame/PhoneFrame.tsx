import styles from "./PhoneFrame.module.css";

type PhoneFrameProps = {
  children: React.ReactNode;
};

export default function PhoneFrame({
  children,
}: PhoneFrameProps) {
  return (
    <div className={styles.phone}>
      {children}
    </div>
  );
}