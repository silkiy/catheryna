export interface LoveCoupon {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  terms: string;
  tag: string;
  whatsappText: string;
}

export interface EditorialPhoto {
  id: number;
  src: string;
  title: string;
  annotation: string;
  category: "moments" | "portraits" | "details";
  date: string;
}

export interface LoveReason {
  id: number;
  note: string;
  detail: string;
}

export const BIRTHDAY_CONFIG = {
  // targetDate format: YYYY-MM-DDTHH:mm:ss
  targetDate: "2026-12-13T00:00:00",
  displayDate: "13 Desember 2026",
  recipientName: "Catheryna",
  recipientFullName: "Catheryna Rachma Cloudiya",
  partnerWhatsApp: "",
  editionTag: "CATHERYNA • 13 DESEMBER 2026",
  location: "",
};

export const FRIEND_MESSAGE = {
  eyebrow: "Kata dari teman",
  quote:
    "happy birthday perempuan cantikk atas nama catheryna rachma cloudiya, tetap mekarr seperti bunga yaa walaupun nantinya akan layu, bunga tetaplah bunga sayanggkuu.",
};

export const EDITORIAL_LETTER = {
  headline: "Selamat Ulang Tahun, Catheryna.",
  editionInfo: "Edisi Khusus",
  paragraphs: [
    "Selamat ulang tahun, Catheryna.",
    "Semoga hari ini membawa ketenangan, tawa, dan kebahagiaan yang halus. Semoga kamu dikelilingi kehangatan, diberi ruang untuk beristirahat, dan menemukan hal-hal kecil yang membuat hati terasa lega.",
    "Di usia baru, semoga kamu tetap jadi diri kamu. Semoga hal-hal baik datang perlahan, harapan terasa nyata, dan langkah-langkah kecilmu terus berarti.",
    "Terima kasih sudah hadir dan menjadi bagian dari cerita orang-orang di sekitarmu. Semoga Catheryna selalu mendapatkan alasan untuk tersenyum.",
  ],
  signOff: "Dengan hangat,",
  signature: "Seseorang yang merayakanmu",
};

export const LOVE_REASONS: LoveReason[] = [
  { id: 1, note: "Karena kamu adalah kamu", detail: "Tidak perlu jadi siapa pun selain diri kamu yang sedang kamu jadi." },
  { id: 2, note: "Untuk hari yang baru", detail: "Semoga hal-hal baik datang dengan cara yang lembut." },
  { id: 3, note: "Untuk ketenangan", detail: "Semoga kamu punya ruang untuk bernapas, beristirahat, dan menarik napas panjang." },
  { id: 4, note: "Untuk tawa kecil", detail: "Semoga satu hal receh hari ini bisa membuat kamu ketawa." },
  { id: 5, note: "Untuk harapan", detail: "Semoga usia baru membuka peluang yang terasa tepat waktu." },
  { id: 6, note: "Untuk diri kamu", detail: "Semoga kamu diberi kehangatan, ruang, dan izin untuk tumbuh." },
  { id: 7, note: "Untuk hal sederhana", detail: "Kadang kebahagiaan hadir lewat sarapan enak, musik pas, atau pagi yang tenang." },
  { id: 8, note: "Untuk momen hangat", detail: "Semoga ada satu momen hari ini yang membuat kamu merasa dikasihi." },
  { id: 9, note: "Untuk masa depan", detail: "Semoga langkah kecilmu hari ini membawa kamu ke tempat yang lebih baik." },
  { id: 10, note: "Untuk versi kamu", detail: "Semoga kamu tetap berani menjadi orang yang kamu mau." },
  { id: 11, note: "Untuk penghargaan", detail: "Semoga usaha-usaha kamu diperhatikan dan hal-hal kecilmu dihargai." },
  { id: 12, note: "Untuk permulaan", detail: "Semoga hari ini jadi awal dari bab yang lebih lembut." },
  { id: 13, note: "Untuk kebaikan", detail: "Semoga kamu menerima lebih banyak kebaikan daripada yang pernah kamu kira." },
  { id: 14, note: "Untuk kebersamaan", detail: "Semoga ada orang yang hadir sama-sama, meski tidak perlu kata-kata panjang." },
  { id: 15, note: "Untuk Catheryna", detail: "Selamat bertambah usia. Semoga hari ini penuh hal-hal yang membuatmu tersenyum." },
];

export const EDITORIAL_COUPONS: LoveCoupon[] = [
  {
    id: "coupon-01",
    code: "CAT-01",
    title: "Voucher Pelukan Hangat",
    subtitle: "Satu pelukan tanpa perlu alasan",
    description: "Klaim momen hangat di mana kamu bisa duduk tenang, bercerita singkat, atau sekadar diam bersama.",
    terms: "Berlaku kapan saja • Tanpa syarat ribet",
    tag: "Warm Token",
    whatsappText: "Hai, aku mau klaim Voucher Pelukan Hangat untuk ulang tahunku, Catheryna!",
  },
  {
    id: "coupon-02",
    code: "CAT-02",
    title: "Voucher Tawa Bersama",
    subtitle: "Waktu singkat untuk ketawa lepas",
    description: "Pilih obrolan receh, cerita lucu, atau hal yang belum pernah dibicarakan. Yang penting suasananya ringan.",
    terms: "Durasi fleksibel • Boleh repeat",
    tag: "Joy Session",
    whatsappText: "Hai, aku mau klaim Voucher Tawa Bersama (CAT-02) untuk ulang tahunku!",
  },
  {
    id: "coupon-03",
    code: "CAT-03",
    title: "Voucher Waktu Teduh",
    subtitle: "Jeda hening yang tidak perlu produktif",
    description: "Waktu untuk rebahan santai, playlist pilihanmu, secangkir minum, atau sekadar melepas kepenatan.",
    terms: "Tidak perlu agenda • Waktu bisa dipilih",
    tag: "Quiet Time",
    whatsappText: "Hai, aku mau klaim Voucher Waktu Teduh (CAT-03). Ayo cari waktu tenang berdua.",
  },
  {
    id: "coupon-04",
    code: "CAT-04",
    title: "Voucher Jalan Santai",
    subtitle: "Keluar sebentar dengan tujuan tidak jelas",
    description: "Jalan-jalan pelan, mencari kafe, menikmati sore, atau sekadar pindah suasana dari rutinitas.",
    terms: "Rute ditentukan bersama • Waktu fleksibel",
    tag: "Day Out",
    whatsappText: "Hai, aku mau klaim Voucher Jalan Santai (CAT-04). Ayo cari waktu ringan berdua.",
  },
  {
    id: "coupon-05",
    code: "CAT-05",
    title: "Voucher Makan Pilihanmu",
    subtitle: "Kamu pilih tempat dan suasananya",
    description: "Makan santai di tempat yang kamu suka, coba menu baru, atau pulang dengan makanan favoritmu. Tidak perlu tebak favorit; kamu yang pilih.",
    terms: "Menu ditentukan kamu • Peserta inti kamu",
    tag: "Dining Choice",
    whatsappText: "Hai, aku mau klaim Voucher Makan Pilihanmu (CAT-05). Kamu pilih tempatnya ya!",
  },
  {
    id: "coupon-06",
    code: "CAT-06",
    title: "Voucher Permintaan Kecil",
    subtitle: "Satu hal hangat yang boleh kamu minta",
    description: "Tulis satu permintaan kecil yang realistis untuk hari ini atau minggu ini. Tidak perlu besar; yang penting terasa diperhatikan.",
    terms: "Satu permintaan • Best effort",
    tag: "Small Wish",
    whatsappText: "Hai, aku mau klaim Voucher Permintaan Kecil (CAT-06). Aku punya satu permintaan kecil...",
  },
];

// Six photos provided for Catheryna. Contents are not altered; captions stay neutral.
export const EDITORIAL_PHOTOS: EditorialPhoto[] = [
  { id: 1, src: "/img/photo-1.jpeg", title: "Foto Catheryna 1", annotation: "Foto khusus Catheryna.", category: "moments", date: "13 Desember 2026" },
  { id: 2, src: "/img/photo-2.jpeg", title: "Foto Catheryna 2", annotation: "Foto khusus Catheryna.", category: "moments", date: "13 Desember 2026" },
  { id: 3, src: "/img/photo-3.jpeg", title: "Foto Catheryna 3", annotation: "Foto khusus Catheryna.", category: "moments", date: "13 Desember 2026" },
  { id: 4, src: "/img/photo-4.jpeg", title: "Foto Catheryna 4", annotation: "Foto khusus Catheryna.", category: "moments", date: "13 Desember 2026" },
  { id: 5, src: "/img/photo-5.jpeg", title: "Foto Catheryna 5", annotation: "Foto khusus Catheryna.", category: "moments", date: "13 Desember 2026" },
  { id: 6, src: "/img/photo-6.jpeg", title: "Foto Catheryna 6", annotation: "Foto khusus Catheryna.", category: "moments", date: "13 Desember 2026" },
];
