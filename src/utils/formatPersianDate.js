export function formatPersianDate(dateValue) {
  if (!dateValue) return "";

  const value = String(dateValue).trim();

  let date;

  // پشتیبانی از تاریخ‌های YYYY/MM/DD و YYYY-MM-DD
  const match = value.match(/^(\d{4})[/-](\d{1,2})[/-](\d{1,2})$/);

  if (match) {
    date = new Date(
      Number(match[1]),
      Number(match[2]) - 1,
      Number(match[3])
    );
  } else {
    date = new Date(value);
  }

  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("fa-IR", {
    calendar: "persian",
    numberingSystem: "arab",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}