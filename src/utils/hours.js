const toMinutes = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

export const formatTime = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hour = h % 12 || 12;
  return m ? `${hour}:${String(m).padStart(2, '0')} ${suffix}` : `${hour} ${suffix}`;
};

const scheduleFor = (hours, day) => hours.find((s) => s.days.includes(day));

/** Returns 'open' | 'lunch' | 'closed' for the given date. */
export function getOpenStatus(hours, date = new Date()) {
  const s = scheduleFor(hours, date.getDay());
  if (!s) return 'closed';
  const now = date.getHours() * 60 + date.getMinutes();
  if (now < toMinutes(s.open) || now >= toMinutes(s.close)) return 'closed';
  if (s.lunch && now >= toMinutes(s.lunch.from) && now < toMinutes(s.lunch.to)) return 'lunch';
  return 'open';
}

export const lunchEnd = (hours, date = new Date()) => scheduleFor(hours, date.getDay())?.lunch?.to;

/** ["Mon – Sat: 10 AM – 9 PM (Lunch 3:30 PM – 5 PM)", "Sun: 10 AM – 3 PM"] */
export function formatHours(hours) {
  return hours.map((s) => {
    const lunch = s.lunch ? ` (Lunch ${formatTime(s.lunch.from)} – ${formatTime(s.lunch.to)})` : '';
    return `${s.label}: ${formatTime(s.open)} – ${formatTime(s.close)}${lunch}`;
  });
}

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/** schema.org OpeningHoursSpecification — lunch break splits the day into two slots. */
export function toOpeningHoursSpec(hours) {
  return hours.flatMap((s) => {
    const dayOfWeek = s.days.map((d) => DAY_NAMES[d]);
    const slots = s.lunch
      ? [
          [s.open, s.lunch.from],
          [s.lunch.to, s.close],
        ]
      : [[s.open, s.close]];
    return slots.map(([opens, closes]) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek,
      opens,
      closes,
    }));
  });
}
