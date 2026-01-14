import i18n from "../i18n.ts";

export default function formatDate(date: Date): string {
  return new Intl.DateTimeFormat(i18n.language, {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  }).format(date);
}