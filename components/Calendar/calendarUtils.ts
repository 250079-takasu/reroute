export function generateCalendar(year: number, month: number) {
  const firstDay = new Date(year, month, 1).getDay();
  const lastDate = new Date(year, month + 1, 0).getDate();

  const days: (number | null)[] = [];

  // 月初まで空白を入れる
  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }

  // 日付を追加
  for (let day = 1; day <= lastDate; day++) {
    days.push(day);
  }

  return days;
}