const address =
  "Kp. Suradita RT 004 / RW 001, Desa Suradita, Kec. Cisauk, Kab. Tangerang – Banten";

export const invitation = {
  brand: {
    name: "Memoirefy",
    footerText: "Created by Memoirefy",
    footerNote: "Memories, Made for You.",
  },

  event: {
    type: "Walimatul Khitan",
    title: "Walimatul Khitan Labib Musthafa Kamil",
    dateLabel: "Sabtu, 2 Januari 2027",
    dateShort: "Sabtu · 02 Januari 2027",
    
    startAt: "2027-01-02T08:00:00+07:00",
    timezone: "Asia/Jakarta",
    mainTimeLabel: "08.00 WIB – Selesai",
  },

  child: {
    name: "Labib Musthafa Kamil",
    nickname: "Kamil",
    firstLine: "Labib",
    secondLine: "Musthafa Kamil",
  },

  parents: {
    father: "Bapak Ahmad Khotib",
    mother: "Ibu Lisnawati",
  },

  venue: {
    address,
    addressLines: [
      "Kp. Suradita RT 004 / RW 001,",
      "Desa Suradita, Kec. Cisauk,",
      "Kab. Tangerang – Banten",
    ],
    // No verified pin was supplied, so this is a Google Maps search for the address.
    mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
  },

  schedule: [
    {
      title: "Acara Pertama",
      time: "08.00 WIB",
      note: "Pembukaan & prosesi walimatul khitan",
    },
    { title: "Syukuran", time: "13.00 WIB", note: "Doa bersama & ramah tamah" },
  ],

  media: {
    cover: "/images/kamil.webp",
    portrait: "/images/kamil.webp",
    audio: "/audio/ambient.mp3",
  },

  verse: {
    arabic: "رَبِّ هَبۡ لِي مِن لَّدُنكَ ذُرِّيَّةٗ طَيِّبَةًۖ إِنَّكَ سَمِيعُ ٱلدُّعَآءِ",
    translation:
      "Ya Tuhanku, berilah aku keturunan yang baik dari sisi-Mu, sesungguhnya Engkau Maha Mendengar doa.",
    source: "QS. Ali 'Imran: 38",
  },

  gifts: {
    accounts: [
      { bankName: "BCA", accountName: "Lisnawati", accountNumber: "8012054792" },
      { bankName: "BCA", accountName: "Ahmad Khotib", accountNumber: "7263043610" },
    ],
  },
} as const;

export type Invitation = typeof invitation;

export function formatAccountNumber(value: string): string {
  return value.replace(/(\d{4})(?=\d)/g, "$1 ");
}
