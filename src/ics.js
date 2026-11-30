// Exports the week as a calendar file.
//
// A web page cannot set a phone alarm. Browsers have no way to schedule a notification
// for a time when the page is closed: the Notification Triggers API that would have
// allowed it never shipped, and on iOS a web app gets nothing of the sort at all.
// A phone's own calendar app can, so the plan goes out as .ics with an alert on each
// event and the phone does the waking up. Times are written as floating local time,
// with no timezone, so the events stay put if you travel.

const WD = ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'];
const pad = n => String(n).padStart(2, '0');
const esc = s => String(s).replace(/([\\,;])/g, '\\$1').replace(/\r?\n/g, '\\n');

// RFC 5545 caps a line at 75 octets; the rest continues on lines starting with a space.
const fold = line => {
  if (line.length <= 75) return [line];
  const out = [line.slice(0, 75)];
  let s = line.slice(75);
  while (s.length > 74) { out.push(' ' + s.slice(0, 74)); s = s.slice(74); }
  if (s) out.push(' ' + s);
  return out;
};

const stampUTC = d => `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`;

/** The next date on or after today that falls on dayIdx, where 0 is Monday. */
const nextOn = (dayIdx, carry) => {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  const want = (dayIdx + 1) % 7; // JS: 0 is Sunday
  d.setDate(d.getDate() + ((want - d.getDay() + 7) % 7) + carry);
  return d;
};

const local = (dayIdx, mins) => {
  const carry = Math.floor(mins / 1440);
  const m = ((mins % 1440) + 1440) % 1440;
  const d = nextOn(dayIdx, carry);
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(Math.floor(m / 60))}${pad(m % 60)}00`;
};

/**
 * days: [{ day, name, events: [{ title, mins, detail, page, dur }] }]
 * Each event becomes one weekly repeating appointment with an alert.
 */
export function buildICS(days, { lead = 5, name = 'Looksmax plan' } = {}) {
  const now = stampUTC(new Date());
  const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//face-docs//planner//EN',
    'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', `X-WR-CALNAME:${esc(name)}`];

  let seq = 0;
  for (const d of days) {
    for (const e of d.events) {
      const start = local(d.day, e.mins);
      const end = local(d.day, e.mins + (e.dur || 15));
      const desc = [e.detail, e.page ? `More: https://natqh.github.io/face-docs/#/docs/${e.page}` : null]
        .filter(Boolean).join('\n\n');
      L.push('BEGIN:VEVENT',
        `UID:plan-${d.day}-${seq++}-${now}@face-docs`,
        `DTSTAMP:${now}`,
        `DTSTART:${start}`,
        `DTEND:${end}`,
        `RRULE:FREQ=WEEKLY;BYDAY=${WD[d.day]}`,
        `SUMMARY:${esc(e.title)}`,
        desc ? `DESCRIPTION:${esc(desc)}` : 'DESCRIPTION:',
        'BEGIN:VALARM',
        `TRIGGER:-PT${Math.max(0, lead)}M`,
        'ACTION:DISPLAY',
        `DESCRIPTION:${esc(e.title)}`,
        'END:VALARM',
        'END:VEVENT');
    }
  }
  L.push('END:VCALENDAR');
  return L.flatMap(fold).join('\r\n') + '\r\n';
}

export function download(text, filename) {
  const url = URL.createObjectURL(new Blob([text], { type: 'text/calendar;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
