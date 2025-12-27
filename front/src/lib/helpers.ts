// ---- helpers ----

// "03:00 pm" -> {h,m} in 24h
export const parse12h = (s: string) => {
  const [hhmm, ap] = s.trim().split(" ");
  const [hhStr, mmStr] = hhmm.split(":");
  let h = parseInt(hhStr, 10);
  const m = parseInt(mmStr, 10);

  const isPM = ap.toLowerCase() === "pm";
  if (h === 12) h = isPM ? 12 : 0;
  else h = isPM ? h + 12 : h;

  return { h, m };
};

export const buildStartEnd = (d: Date, range: string) => {
  const [startStr, endStr] = range.split(" - ");

  const startParts = parse12h(startStr);
  const endParts = parse12h(endStr);

  const start = new Date(d);
  start.setHours(startParts.h, startParts.m, 0, 0);

  const end = new Date(d);
  end.setHours(endParts.h, endParts.m, 0, 0);

  return { start, end };
};

// Label: "Sun, Jan 5 · 3 PM – 4 PM"
export const formatLogLabel = (d?: Date, range?: string) => {
  if (!d || !range) return "";

  const { start, end } = buildStartEnd(d, range);

  const dayFmt = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(start);

  const timeFmt = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    hour12: true,
  });

  return `${dayFmt} · ${timeFmt.format(start)} – ${timeFmt.format(end)}`;
};

export const formatDate = (d?: Date) => {
  if (!d) return "";
  return new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "long",
  }).format(d);
};

export const formatTimeLabel = (value: string) => {
  const [start, end] = value.split(" - ");
  const formatHour = (t: string) => parseInt(t.split(":")[0], 10);
  const period = start.includes("pm") ? "pm" : "am";
  return `${formatHour(start)}-${formatHour(end)} ${period}`;
};

// برای ذخیره داخل فرم (string) یک فرمت ثابت می‌دیم: "YYYY-MM-DD"
export const toYMD = (d: Date) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
};

export const formatIranPhone = (value: string) => {
  // فقط عددها
  let digits = value.replace(/\D/g, "");

  // حذف 0 اول یا 98
  if (digits.startsWith("0")) digits = digits.slice(1);
  if (digits.startsWith("98")) digits = digits.slice(2);

  // محدودیت طول (9121111111)
  digits = digits.slice(0, 10);

  const part1 = digits.slice(0, 3);
  const part2 = digits.slice(3, 6);
  const part3 = digits.slice(6, 10);

  let result = "+98";
  if (part1) result += ` ${part1}`;
  if (part2) result += ` ${part2}`;
  if (part3) result += ` ${part3}`;

  return result;
};

// modal Date

export function parseToDate(value?: string): Date | undefined {
  if (!value) return undefined;

  const d1 = new Date(value);
  if (!Number.isNaN(d1.getTime())) return d1;

  const m = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (m) {
    const y = Number(m[1]);
    const mm = Number(m[2]);
    const dd = Number(m[3]);
    const d2 = new Date(y, mm - 1, dd);
    if (!Number.isNaN(d2.getTime())) return d2;
  }

  return undefined;
}
