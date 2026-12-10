/**
 * ============================================================
 *  SHADI KI SAARI DETAILS YAHAN HAIN
 *  Card par koi bhi cheez badalni ho to sirf yeh file edit karein.
 * ============================================================
 */

export interface WeddingEvent {
  /** Andar ki pehchaan (badalne ki zaroorat nahi) */
  key: string;
  title: string;
  titleUr: string;
  /** Format: YYYY-MM-DD */
  date: string;
  /** 24-ghante ka format, Pakistan time. Misal: "19:00" = shaam 7 baje */
  time: string;
  /** Khatam hone ka waqt (calendar ke liye) */
  endTime: string;
  /** Khane ki qisam, misal: Lunch / Dinner */
  meal?: string;
  venue: string;
  address: string;
  /** Google Maps ka link. Khali chhor dein to address se khud ban jayega. */
  mapUrl?: string;
}

export const wedding = {
  groom: {
    name: 'Muhammad Mudasir Qamar',
    nameUr: 'محمد مدثر قمر',
  },

  host: {
    en: 'Mrs Muhammad Qamar Ul Haq Anjum',
    ur: 'بیگم محمد قمر الحق انجم',
  },

  /** Dawat ke alfaaz: naam se pehle aur naam ke baad. \n se nayi line shuru hoti hai. */
  invite: {
    en: 'cordially invites you to attend\nthe wedding of our beloved son',
    urBefore: 'اپنے پیارے بیٹے',
    urAfter: 'کی شادی خانہ آبادی کے موقع پر\nدعوتِ ولیمہ میں آپ کی شرکت کی متمنی ہیں',
  },

  events: [
    {
      key: 'walima',
      title: 'Walima',
      titleUr: 'ولیمہ',
      date: '2026-12-28',
      time: '13:00',
      endTime: '16:00',
      meal: 'Lunch',
      venue: 'Lahore Palace Marquee',
      address: 'Main Sumandri Road, near Police Station Roshan Wala, Faisalabad',
      mapUrl: 'https://maps.app.goo.gl/u8MxDBVeXAkueh2r9',
    },
  ] as WeddingEvent[],

  rsvp: {
    /** Country code ke saath, bina + aur space ke. Misal: 923001234567 */
    whatsapp: '923701813992',
    /** WhatsApp par jane wala message. Mehman ka naam aakhir mein khud lag jata hai. */
    yes: 'Assalam-o-Alaikum! Muhammad Mudasir Qamar ke walime ki dawat mili, bohat shukriya. InshaAllah zaroor aayenge.',
    no: 'Assalam-o-Alaikum! Muhammad Mudasir Qamar ke walime ki dawat mili, bohat shukriya. Mazrat ke sath, hum shirkat nahi kar sakenge. Allah Pak mubarak kare.',
    /** Call ke liye numbers */
    phones: ['0370-1813992', '0303-9259253'],
  },

  /** Background music. public/ folder mein `music.mp3` rakhein. File na ho to music button chhup jayega. */
  music: '/music.mp3',

  /** Card ke bilkul aakhir mein banane wale ka naam. Naam par click se is number ki WhatsApp chat khulti hai. */
  developer: {
    name: 'Muhammad Umar',
    whatsapp: '923107029087',
    message: 'Assalam-o-Alaikum Umar! Maine Mudasir Qamar ka digital wedding card dekha, bohat acha laga. Mujhe bhi aisa card banwana hai.',
  },
};

/* ---------- Helper functions (inhein badalne ki zaroorat nahi) ---------- */

const PK_OFFSET = '+05:00';

export function eventStart(e: WeddingEvent): Date {
  return new Date(`${e.date}T${e.time}:00${PK_OFFSET}`);
}

export function eventEnd(e: WeddingEvent): Date {
  const end = new Date(`${e.date}T${e.endTime}:00${PK_OFFSET}`);
  // Agar khatam hone ka waqt aadhi raat ke baad ho to agla din
  if (end <= eventStart(e)) end.setDate(end.getDate() + 1);
  return end;
}

export function mapLink(e: WeddingEvent): string {
  return e.mapUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${e.venue}, ${e.address}`)}`;
}
