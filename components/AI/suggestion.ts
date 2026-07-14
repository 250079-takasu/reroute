import { Schedule } from "../../data/scheduleData";

export type SuggestionType =
  | "early"
  | "late"
  | "delay";

export function createSuggestion(
  type: SuggestionType,
  current: Schedule,
  next?: Schedule
) {
  if (!next) {
    return "今日の予定は終了です！お疲れさまでした😊";
  }

  switch (type) {
    case "early":
      return `予定が早く終わりました！

次は「${next.title}」です。

空いた時間を有効活用しましょう。`;

    case "late":
      return `少し遅れそうです。

次は「${next.title}」です。

急いで移動すると間に合う可能性があります。`;

    case "delay":
      return `大幅に遅れています。

次の「${next.title}」に影響があります。

予定のリルートをおすすめします。`;

    default:
      return `次は「${next.title}」です。`;
  }
}