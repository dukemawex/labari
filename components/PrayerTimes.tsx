const PRAYER_TIMES = [
  { city: "Kano", next: "Zuhr 12:31" },
  { city: "Kaduna", next: "Zuhr 12:29" },
  { city: "Sokoto", next: "Zuhr 12:37" },
  { city: "Abuja", next: "Zuhr 12:33" },
];

export function PrayerTimes() {
  return (
    <div className="grid gap-2 text-xs text-[#F5F0E8]/90 sm:grid-cols-2">
      {PRAYER_TIMES.map((item) => (
        <p key={item.city}>
          {item.city}: <span className="font-semibold text-[#D4A017]">{item.next}</span>
        </p>
      ))}
    </div>
  );
}
