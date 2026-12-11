import { eventEnd, eventStart, wedding, type WeddingEvent } from '../data/wedding';
import { toUtcStamp } from './format';

function eventTitle(e: WeddingEvent): string {
  return `${e.title}: ${wedding.groom.name}`;
}

function eventLocation(e: WeddingEvent): string {
  return `${e.venue}, ${e.address}`;
}

/** Android / Google Calendar ke liye link */
export function googleCalendarUrl(e: WeddingEvent): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: eventTitle(e),
    dates: `${toUtcStamp(eventStart(e))}/${toUtcStamp(eventEnd(e))}`,
    location: eventLocation(e),
    details: `Contact: ${wedding.contact.phones.join(', ')}`,
    ctz: 'Asia/Karachi',
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}

function icsEscape(s: string): string {
  return s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
}

/** iPhone / Outlook ke liye .ics file ka text */
export function icsContent(e: WeddingEvent): string {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Wedding Card//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${e.key}-${e.date}@wedding-card`,
    `DTSTAMP:${toUtcStamp(new Date())}`,
    `DTSTART:${toUtcStamp(eventStart(e))}`,
    `DTEND:${toUtcStamp(eventEnd(e))}`,
    `SUMMARY:${icsEscape(eventTitle(e))}`,
    `LOCATION:${icsEscape(eventLocation(e))}`,
    icsEscape(`DESCRIPTION:Contact: ${wedding.contact.phones.join(', ')}`),
    'BEGIN:VALARM',
    'TRIGGER:-PT3H',
    'ACTION:DISPLAY',
    `DESCRIPTION:${icsEscape(e.title)}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return lines.join('\r\n');
}
