const address =
  "Kp. Suradita RT 004 / RW 001, Desa Suradita, Kec. Cisauk, Kab. Tangerang – Banten";

export const invitation = {
  brand: {
    name: "Memoirefy",
    tagline: "A moment to remember",
    footerText: "Created by Memoirefy",
    footerNote: "Crafting moments into memories.",
  },

  event: {
    type: "Walimatul Khitan",
    title: "Walimatul Khitan Labib Musthafa Kamil",
    dateLabel: "Sabtu, 2 Januari 2027",
    dateShort: "Sabtu · 02 Januari 2027",
    dateEnglish: "Saturday · 02 January 2027",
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

  // Empty string = placeholder is shown. Drop a WebP file in public/ and set the path.
  media: {
    cover: "/images/cover.webp",
    portrait: "/images/labib.webp",
    audio: "", // e.g. "/audio/ambient.mp3"
    gallery: [
      { src: "/images/gallery/1.webp", alt: "Momen keluarga 1", caption: "01 / Moment", ratio: "aspect-[4/5]", span: "col-span-7 mt-6" },
      { src: "/images/gallery/2.webp", alt: "Momen keluarga 2", caption: "02 / Together", ratio: "aspect-[3/4]", span: "col-span-5" },
      { src: "/images/gallery/3.webp", alt: "Momen keluarga 3", caption: "03 / Our story", ratio: "aspect-[3/4]", span: "col-span-5" },
      { src: "/images/gallery/4.webp", alt: "Momen keluarga 4", caption: "04 / Joy", ratio: "aspect-[4/5]", span: "col-span-7 mt-6" },
      { src: "/images/gallery/5.webp", alt: "Momen keluarga 5", caption: "05 / Gratitude", ratio: "aspect-[4/5]", span: "col-span-7 mt-6" },
      { src: "/images/gallery/6.webp", alt: "Momen keluarga 6", caption: "06 / Memories", ratio: "aspect-[3/4]", span: "col-span-5" },
    ],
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
    delivery: {
      recipient: "Klinik Bidan Lisna",
      lines: [
        "Kp. Suradita RT 004 / RW 001,",
        "Desa Suradita, Kec. Cisauk,",
        "Kab. Tangerang – Banten",
      ],
      copyText: `Klinik Bidan Lisna, ${address}`,
    },
  },
} as const;

export type Invitation = typeof invitation;

export function formatAccountNumber(value: string): string {
  return value.replace(/(\d{4})(?=\d)/g, "$1 ");
}
