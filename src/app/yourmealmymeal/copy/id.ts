import type { Copy } from "./types";

const id: Copy = {
  appName: "Makananmu, Makananku",
  quote: ["“", "”"],
  store: { download: "Unduh" },

  landing: {
    meta: {
      title: "Makananmu, Makananku",
      description:
        "Aplikasi untuk mengisi nampan dengan satu foto per waktu makan (sarapan, makan siang, makan malam) dan saling memperhatikan bersama keluarga atau teman. Halaman pengenalan dan dukungan aplikasi iOS & Android “Makananmu, Makananku”.",
      ogTitle: "Makananmu, Makananku — Daripada nanya “udah makan?”",
      ogDescription:
        "Aplikasi untuk mengisi nampan dengan satu foto per waktu makan (sarapan, makan siang, makan malam) dan saling memperhatikan bersama keluarga atau teman.",
      ogAlt: "Gambar “Makananmu, Makananku”: nampan putih di atas latar kuning telur, hanya kotak makan siang yang terisi warna tomat",
    },
    trayTitle: "Nampan “Makananmu, Makananku”",
    greetings: [
      "Hari ini makan apa?",
      "Udah makan yang bener?",
      "Makan siangnya enak?",
      "Makan malam hari ini, serasa makan bareng",
    ],
    tagline: "Bagi nampan makanmu hari ini ke keluarga & teman, cukup satu foto.",
    together: {
      title: "Satu meja makan bareng",
      lead: "Nampan 2–12 orang yang kumpul lewat kode undangan ada di satu meja. Nggak perlu nanya, kelihatan siapa yang belum makan.",
    },
    featuresTitle: "Yang bisa kamu lakukan",
    features: [
      { title: "Satu kotak per makan", tail: "Foto atau pilih dari album, langsung masuk" },
      { title: "Atur posisinya sendiri", tail: "Geser dan perbesar biar makanan nggak kepotong" },
      { title: "Colek kotak kosong", tail: "Belum makan? Colek pelan-pelan" },
      { title: "Cukup satu nampan", tail: "Unggah sekali, muncul di semua grup" },
      { title: "Reaksi · komentar", tail: "Cukup bilang “kelihatan enak!”" },
      { title: "Sehari jadi satu gambar", tail: "Simpan nampan hari itu ke galeri" },
    ],
    statement: { before: "Bukannya nanya “Udah makan?”, ", em: "kotak kosong", after: " yang duluan bicara." },
    story: [
      "Buat yang tinggal sendiri, makan sering jadi hal pertama yang dikerjakan asal-asalan. Satu-satunya cara tahu cuma telepon dan nanya, dan jawabannya hampir selalu “udah makan kok”.",
      "Jadi, daripada nanya, kami bikin semuanya kelihatan. Ini bukan aplikasi omelan otomatis, tapi aplikasi yang bikin kamu nggak repot nanya kabar. Makanya kotak kosong nggak dimarahi. Waktu makan ada tiga, camilan cuma bonus.",
    ],
    faqTitle: "Pertanyaan yang sering diajukan",
    faq: [
      {
        q: "Siapa yang bisa lihat fotoku?",
        a: "Cuma orang yang satu grup sama kamu. Batasan ini dipasang langsung di database, bukan cuma di tampilan aplikasi, jadi biarpun aplikasinya diotak-atik, makanan orang lain tetap nggak bisa diambil. Penyimpanan foto bersifat privat dan link-nya cuma berlaku sebentar.",
      },
      {
        q: "Bisa ikut grup keluarga dan grup teman sekaligus?",
        a: "Bisa. Tiap orang cuma punya satu nampan, jadi sekali kamu unggah sarapan, itu langsung muncul di semua grup yang kamu ikuti. Nggak perlu unggah ulang di tiap grup.",
      },
      {
        q: "Berapa kali aku bisa kirim colek?",
        a: "Biar nggak jadi banjir notifikasi, server menghitung jumlahnya per hari. Kalau sudah habis, kamu bisa nonton iklan singkat untuk dapat beberapa lagi, dan itu juga ada batas hariannya. Kotak camilan cuma bonus, jadi nggak bisa dicolek.",
      },
      {
        q: "Ada iklannya?",
        a: "Ada iklan satu baris yang digambar menyatu dengan tampilan aplikasi di bagian atas layar Kamera, Grup, dan Aku, iklan layar penuh yang sesekali muncul setelah kamu selesai lihat foto atau selesai mengunggah, dan iklan berhadiah yang cuma ditonton kalau kamu mau dapat colek tambahan. Kami juga mengumpulkan statistik penggunaan untuk memperbaiki aplikasi. Detailnya ada di Kebijakan Privasi.",
      },
      {
        q: "Apa yang terjadi kalau akunku dihapus?",
        a: "Kamu bisa langsung menghapusnya di dalam aplikasi. Semua foto dan catatan yang kamu unggah akan hilang dan nggak bisa dikembalikan. Grup yang kamu buat akan diserahkan ke anggota yang paling lama bergabung di antara yang tersisa, dan kalau nggak ada siapa-siapa, grupnya ikut hilang.",
      },
    ],
    closing: {
      title: "Makan malam hari ini, serasa makan bareng",
      body: "Punya saran fitur atau pertanyaan? Kirim email kapan saja.",
      privacy: "Kebijakan Privasi",
      deleteAccount: "Cara hapus akun",
    },
  },

  join: {
    meta: {
      title: "Udah makan? · Makananmu, Makananku",
      description:
        "Kamu diundang ke meja makan. Catat makananmu hari ini di nampan. Salin kode undangannya, masukkan di aplikasi, dan kamu langsung masuk grup.",
      ogTitle: "Udah makan?",
      ogDescription: "Kamu diundang ke meja makan · Catat makananmu hari ini di nampan",
      ogAlt: "Gambar undangan: nampan putih dengan empat kotak yang masih kosong di tengah latar kuning telur muda, diapit sendok warna tomat dan garpu warna mint",
    },
    trayTitle: "Nampan kosong yang belum terisi apa-apa",
    title: "Udah makan?",
    sub: "Catat makananmu hari ini di nampan, yuk!",
    pill: "Kamu diundang makan bareng · Yuk isi",
    step1: "Salin kode undangannya",
    copyAria: "Salin kode undangan {code}",
    noCodeAria: "Tidak ada kode undangan",
    copied: "Tersalin!",
    missing: [
      "Kode undangan di link ini hilang atau terpotong.",
      "Minta kodenya lagi ke yang mengundangmu, ya.",
    ],
    step2: "Pasang aplikasi, lalu masukkan",
    hint: {
      before: "Tab ",
      tab: "Grup",
      after: " di bawah",
      add: "Tambah grup",
      join: "Gabung pakai kode undangan",
    },
    openInApp: "Sudah punya aplikasinya? · Buka",
    limit: "Maks. 12 orang per grup. Kalau sudah penuh, nggak bisa gabung.",
    about: "Tentang Makananmu, Makananku",
    privacy: "Privasi",
  },

  shell: {
    homeAria: "Ke beranda Makananmu, Makananku",
    about: "Tentang",
    privacy: "Kebijakan Privasi",
    terms: "Ketentuan Layanan",
    deleteAccount: "Hapus akun",
    language: "Bahasa",
  },

  legal: {
    badge: "Makananmu, Makananku · Legal",
    updated: "Terakhir diperbarui",
    koreanPrevails: "Ini adalah terjemahan; jika ada perbedaan, versi bahasa Korea yang berlaku.",
    koreanLink: "Lihat versi bahasa Korea",
  },

  privacy: {
    title: "Kebijakan Privasi Makananmu, Makananku",
    description:
      "Penjelasan tentang informasi yang diproses oleh aplikasi iOS & Android “Makananmu, Makananku”, siapa yang bisa melihat foto dan catatan makanmu, serta cara menghapus akun.",
    updatedAt: "30 November 2026",
    sections: [
      {
        h: "1. Ringkasan",
        blocks: [
          {
            p: "“Makananmu, Makananku” (네밥내밥, selanjutnya disebut “Aplikasi”) adalah aplikasi iOS dan Android untuk mencatat makanan hari ini dengan foto dan membagikannya dengan orang-orang di grup yang sama. Kebijakan ini menjelaskan informasi yang diproses oleh Aplikasi, tujuannya, dan pilihan yang kamu miliki sebagai pengguna.",
          },
          { p: "Singkatnya:" },
          {
            ul: [
              "Foto dan catatan makan **hanya terlihat oleh orang yang berada di grup yang sama denganmu**.",
              "Aplikasi menampilkan **iklan native, iklan interstisial, dan iklan berhadiah dari Google AdMob**. Iklan native tampil sebagai satu baris yang digambar menyatu dengan tampilan Aplikasi di bagian atas layar Kamera, Grup, dan Aku; iklan interstisial sesekali muncul di layar penuh setelah kamu selesai melihat foto atau selesai mengunggah; sedangkan iklan berhadiah kamu pilih sendiri untuk ditonton saat colekmu habis. Untuk statistik penggunaan, kami memakai Google Analytics for Firebase. Nama, email, foto, dan catatan makan tidak diberikan ke layanan-layanan ini.",
              "Di iOS, setelah login kami **menanyakan dulu apakah kamu mengizinkan** pelacakan iklan; kalaupun kamu menolak, semua fitur Aplikasi tetap bisa dipakai.",
              "Kamu bisa menghapus akun **langsung di dalam Aplikasi**, dan saat dihapus, foto serta catatanmu ikut terhapus.",
              "Di **Kantin Makan Bareng** (ruang real-time untuk duduk dan makan bersama tanpa mengobrol), nama, karakter, dan gerakanmu terlihat oleh orang di ruangan yang sama. Di kantin makan sendiri yang bisa dimasuki siapa saja, foto **hanya terlihat jika kamu menyalakan “Tunjukkan makananku”**.",
            ],
          },
          { p: "Untuk pertanyaan, silakan hubungi [contact@joowonkoh.com](contact)." },
        ],
      },
      {
        h: "2. Informasi yang kami kumpulkan",
        blocks: [
          {
            ul: [
              "**Alamat email** — diterima melalui login Apple atau Google. Hanya digunakan untuk mengenali siapa yang login.",
              "**Nama tampilan** — nama yang terlihat oleh orang-orang di grupmu. Kamu sendiri yang menentukan dan bisa mengubahnya kapan saja.",
              "**Foto makanan** — foto yang kamu ambil sendiri atau pilih dari album. Inilah tujuan utama Aplikasi.",
              "**Tanggal dan waktu makan** — diperlukan untuk mengetahui foto itu untuk waktu makan yang mana, di hari apa.",
              "**Token notifikasi push perangkat** — disimpan untuk mengetahui ke mana notifikasi harus dikirim.",
              "**Komentar** — tulisan yang kamu tinggalkan di makanan orang dalam grup yang sama. Hanya terlihat oleh orang di grup tersebut.",
              "**Foto profil** — foto yang kamu unggah sendiri. Hanya terlihat oleh orang yang berada di grup yang sama denganmu.",
              "**Catatan laporan dan blokir** — siapa melaporkan apa dan mengapa, serta siapa memblokir siapa. Hanya digunakan untuk menangani konten yang tidak pantas.",
              "**Pengenal akun** — rangkaian karakter acak yang dibuat otomatis saat mendaftar. Hanya digunakan untuk menghubungkan foto dan catatan dengan pemiliknya, dan tidak seperti nama atau email, tidak ditampilkan di layar.",
              "**Nama panggilan** — nama yang kamu berikan untuk orang di grup yang sama. Hanya terlihat olehmu, dan orang yang diberi nama panggilan tidak akan tahu.",
              "**Kunci widget dan token notifikasi push widget** — disimpan di setiap perangkat saat kamu memakai widget layar utama, agar widget bisa mengambil nampan hari ini dari orang-orang yang kamu pilih dan menggambar ulang saat ada makanan baru diunggah. Ikut dihapus saat kamu logout atau menghapus akun.",
              "**Informasi penggunaan Kantin Makan Bareng** — kantin yang kamu masuki, kursi yang kamu duduki, posisi yang kamu lalui, sapaan yang kamu ketuk (seperti “Selamat makan!”), serta makanan di nampan yang kamu bawa dan foto yang kamu pilih. Hanya digunakan untuk ditampilkan kepada orang di ruangan yang sama selama kamu berada di sana, dan dihapus saat kamu keluar dari ruangan. Jika kamu masuk sebagai tamu lewat browser di luar Aplikasi, satu pengenal tamu acak disimpan di perangkat tersebut.",
            ],
          },
          { p: "Untuk iklan dan statistik penggunaan, informasi berikut diproses." },
          {
            ul: [
              "**Informasi penggunaan Aplikasi** — layar yang dilihat dan fitur yang digunakan, ID instance aplikasi, jenis perangkat dan OS, serta perkiraan wilayah. Digunakan untuk mengetahui fitur mana yang dipakai dan memperbaiki Aplikasi, dan diproses oleh Google Analytics for Firebase.",
              "**Pengenal iklan dan informasi iklan** — IDFA di iOS atau ID iklan di Android, serta informasi tayangan dan klik iklan. Digunakan untuk menampilkan iklan dan mengukur kinerjanya, dan diproses oleh Google AdMob. Di iOS, jika kamu menolak “Izinkan App untuk Melacak”, IDFA tidak digunakan dan iklan yang ditampilkan bukan iklan yang dipersonalisasi.",
            ],
          },
          {
            p: "Aplikasi tidak mengakses lokasi akurat, kontak, riwayat panggilan, informasi kesehatan, maupun informasi pembayaran.",
          },
          { p: "Pembayaran langganan “Hapus iklan” diproses oleh Apple App Store atau Google Play, dan Aplikasi tidak menerima nomor kartu atau informasi metode pembayaran lainnya. Untuk memeriksa apakah kamu sedang berlangganan dan agar langganan dapat dipakai di beberapa perangkat, pengenal akun dan riwayat pembelianmu (produk langganan, waktu pembelian dan berakhirnya, serta pengenal transaksi dari toko) dikirim ke RevenueCat, layanan pengelolaan langganan." },
        ],
      },
      {
        h: "3. Siapa yang bisa melihat",
        blocks: [
          {
            p: "Foto dan catatan makan hanya terlihat oleh orang yang berada di grup yang sama. Batasan ini tidak hanya ada di tampilan Aplikasi, tetapi **dipasang langsung di database** (Row Level Security), sehingga meskipun seseorang memodifikasi Aplikasi atau meniru komunikasinya secara langsung, makanan orang lain tetap tidak bisa diambil.",
          },
          { p: "Penyimpanan foto bersifat privat, dan link untuk melihat foto hanya berlaku dalam waktu singkat." },
          {
            p: "Token notifikasi push disimpan di tabel terpisah yang hanya bisa dibaca oleh pemiliknya sendiri. Orang di grup yang sama pun tidak bisa melihatnya, karena siapa pun yang mengetahui token bisa mengirim notifikasi apa saja ke perangkat tersebut.",
          },
          {
            p: "Komentar dan reaksi **hanya terlihat di dalam grup tempat ia ditinggalkan**. Meskipun fotonya sama, orang di grup lain tidak bisa melihatnya. Konten yang kamu laporkan atau blokir tidak akan lagi terlihat olehmu sejak saat itu.",
          },
          {
            p: "Widget layar utama mengikuti aturan yang sama dengan layar Aplikasi. Karena widget juga bisa muncul di layar kunci, cakupannya dipersempit sekali lagi agar foto orang yang memblokirmu juga tidak terlihat.",
          },
          {
            p: "Di **Kantin Makan Bareng**, orang di ruangan yang sama bisa melihat nama tampilanmu (“Tamu” untuk pengunjung dari luar Aplikasi), warna karakter, kursi dan gerakan, serta sapaan secara real-time. Tidak ada fitur chat.",
          },
          {
            ul: [
              "**Meja grup** hanya bisa dimasuki oleh orang di grup tersebut. Server memeriksa status login dan keanggotaan grup. Orang di grup bisa melihat foto makanan hari ini yang dipilih masing-masing.",
              "**Kantin makan sendiri** bisa dimasuki siapa saja, jadi foto **tidak ditampilkan secara bawaan** dan diganti gambar nasi, sup, dan lauk. Hanya jika kamu menyalakan “Tunjukkan makananku ke orang di kantin”, foto yang kamu pilih untuk nampan dikirim ke orang-orang di ruangan itu melalui alamat yang hanya berlaku selama satu jam. Kamu bisa mematikannya kapan saja.",
              "Kamu bisa memakai “Sembunyikan” agar orang lain tidak terlihat lagi.",
            ],
          },
        ],
      },
      {
        h: "4. Layanan pihak ketiga",
        blocks: [
          {
            p: "Aplikasi tidak menjual informasi pribadi. Nama, email, foto, dan catatan makan tidak diberikan kepada pihak ketiga untuk tujuan iklan atau analisis. Layanan yang digunakan Aplikasi adalah sebagai berikut.",
          },
          {
            ul: [
              "**Supabase** — login dan penyimpanan data. Servernya berada di Korea Selatan (Seoul).",
              "**Cloudflare R2** — penyimpanan foto makanan dan foto profil. Disimpan secara privat di wilayah Asia-Pasifik, dan setelah hak aksesmu diperiksa, foto dikirim melalui alamat yang hanya berlaku selama satu jam.",
              "**Expo** — pengiriman notifikasi. Di iOS melalui Apple APNs, di Android melalui Google FCM. Teks notifikasi dan token perangkat ikut dikirimkan.",
              "**Apple / Google** — login. Kami menerima alamat emailmu.",
              "**Apple App Store / Google Play** — pembayaran dan pengelolaan langganan “Hapus iklan”. Informasi pembayaran diproses oleh masing-masing toko dan tidak diteruskan ke Aplikasi.",
              "**RevenueCat** — pemeriksaan dan pengelolaan status langganan “Hapus iklan”. Yang dikirim adalah pengenal akun, riwayat pembelian (produk langganan, waktu pembelian dan berakhirnya, serta pengenal transaksi dari toko), jenis perangkat dan OS, versi aplikasi, dan negara. Servernya berada di Amerika Serikat.",
              "**Google AdMob** — iklan native, iklan interstisial, dan iklan berhadiah. Pengenal iklan, informasi tayangan dan klik iklan, serta informasi perangkat dikirimkan.",
              "**Google Analytics for Firebase** — statistik penggunaan. Informasi penggunaan Aplikasi, ID instance aplikasi, dan informasi perangkat dikirimkan.",
              "**Cloudflare Workers dan Durable Objects** — layar Kantin Makan Bareng dan koneksi real-time. Memproses nama tampilan, kursi, gerakan, dan sapaan selama kamu berada di ruangan, serta alamat foto yang kamu pilih untuk ditunjukkan, lalu menghapusnya saat kamu keluar dari ruangan. Sebagian catatan permintaan disimpan selama beberapa hari untuk memperbaiki error.",
              "**Apple APNs (widget)** — memberi tahu widget iOS melalui token notifikasi push widget agar menggambar ulang saat ada makanan baru diunggah.",
            ],
          },
          {
            p: "Cara Google memproses informasi ini dapat dilihat di [Cara Google menggunakan informasi dari situs atau aplikasi yang menggunakan layanan kami](google).",
          },
        ],
      },
      {
        h: "5. Masa penyimpanan",
        blocks: [
          {
            p: "Informasi disimpan selama akun masih ada, dan ikut dihapus saat akun dihapus. Kami tidak menyimpan salinan terpisah. Statistik penggunaan tidak terikat dengan akun dan dihapus setelah 2 bulan sesuai pengaturan bawaan Google Analytics.",
          },
          {
            p: "Kursi, gerakan, sapaan, dan alamat foto di Kantin Makan Bareng dihapus saat kamu keluar dari ruangan; yang disimpan hanya jumlah orang yang sedang ada di setiap kantin.",
          },
        ],
      },
      {
        h: "6. Penghapusan akun",
        blocks: [
          { p: "Kamu bisa langsung menghapusnya di dalam Aplikasi: **Aku > Hapus akun**." },
          {
            p: "Saat dihapus, profil dan nama tampilan, foto profil, file foto yang diunggah, catatan makan, komentar, reaksi, catatan laporan dan blokir, keanggotaan grup, token notifikasi push, nama panggilan (yang kamu berikan maupun yang diberikan kepadamu), serta kunci widget dan token notifikasi push widget akan dihapus seluruhnya dan tidak dapat dikembalikan.",
          },
          {
            p: "Grup yang kamu buat akan diserahkan kepada anggota yang paling lama bergabung di antara yang tersisa. Jika tidak ada yang tersisa, grup tersebut ikut hilang. Satu orang keluar tidak akan membuat grup orang lain hilang.",
          },
        ],
      },
      {
        h: "7. Hak pengguna",
        blocks: [
          {
            ul: [
              "Nama tampilan bisa diubah di Aplikasi kapan saja.",
              "Akun dan semua catatan bisa langsung dihapus dengan cara di nomor 6 di atas. Jika kamu sudah menghapus Aplikasi, silakan lihat [Cara hapus akun](deleteAccount).",
              "Blokir bisa dibuka kapan saja di tab Aku > Orang yang diblokir.",
              "Notifikasi bisa dimatikan kapan saja di pengaturan perangkat.",
              "Pelacakan iklan bisa dimatikan atau ID iklan bisa dihapus kapan saja: di iOS melalui Pengaturan > Privasi & Keamanan > Pelacakan, dan di Android melalui Setelan > Google > Iklan.",
              "Untuk permintaan akses, koreksi, atau penghapusan lainnya, silakan hubungi alamat email di atas.",
            ],
          },
        ],
      },
      {
        h: "8. Privasi anak",
        blocks: [
          {
            p: "Aplikasi tidak ditujukan untuk anak di bawah usia 14 tahun, dan tidak dengan sengaja mengumpulkan informasi dari pengguna di usia tersebut.",
          },
        ],
      },
      {
        h: "9. Perubahan kebijakan",
        blocks: [
          {
            p: "Kebijakan ini dapat diubah untuk menyesuaikan dengan peraturan atau perubahan layanan. Jika ada perubahan pada informasi yang diproses, kami akan memperbarui kebijakan ini terlebih dahulu sebelum versi yang memuat fitur tersebut dirilis, sekaligus mengubah tanggal “Terakhir diperbarui”.",
          },
        ],
      },
    ],
  },

  terms: {
    title: "Ketentuan Layanan Makananmu, Makananku",
    description:
      "Penjelasan tentang syarat penggunaan, batas tanggung jawab, dan informasi operator “Makananmu, Makananku”, aplikasi untuk berbagi foto makanan dengan orang-orang di grupmu.",
    updatedAt: "30 November 2026",
    sections: [
      {
        h: "Pasal 1 (Tujuan)",
        blocks: [
          {
            p: "Ketentuan ini bertujuan untuk menetapkan syarat penggunaan aplikasi iOS dan Android “Makananmu, Makananku” (selanjutnya disebut “Layanan”) yang disediakan oleh 바리바리스튜디오 (Baribari Studio) (perwakilan: 고주원 (Joowon Koh), selanjutnya disebut “Operator”), serta hak, kewajiban, dan tanggung jawab Operator dan pengguna.",
          },
        ],
      },
      {
        h: "Pasal 2 (Isi Layanan)",
        blocks: [
          {
            ol: [
              "Layanan menyediakan fitur bagi pengguna untuk mencatat foto makanan dan berbagi foto, reaksi, serta komentar dengan orang-orang di grup yang sama.",
              "Layanan mencakup fitur seperti membuat grup dan mengundang anggota, notifikasi dan colek, kalender catatan dan kolase, widget layar utama, serta Kantin Makan Bareng (ruang real-time untuk duduk dan makan bersama).",
              "Layanan disediakan secara gratis, dan iklan ditampilkan di layar Layanan.",
              "Kamu dapat memilih langganan berbayar yang menghapus iklan (“Hapus iklan”). Ketentuannya diatur dalam Pasal 11.",
            ],
          },
        ],
      },
      {
        h: "Pasal 3 (Berlakunya dan Perubahan Ketentuan)",
        blocks: [
          {
            ol: [
              "Ketentuan ini berlaku sejak dipublikasikan di halaman ini, dan dengan login ke Layanan, pengguna dianggap telah menyetujui Ketentuan ini.",
              "Operator dapat mengubah Ketentuan ini sepanjang tidak melanggar peraturan perundang-undangan yang berlaku. Jika ada perubahan, tanggal berlaku dan alasannya akan diumumkan di halaman ini sejak 7 hari sebelum tanggal berlaku, dan untuk perubahan yang merugikan pengguna, sejak 30 hari sebelumnya.",
              "Pengguna yang tidak menyetujui Ketentuan yang telah diubah dapat berhenti menggunakan Layanan dengan menghapus akunnya.",
            ],
          },
        ],
      },
      {
        h: "Pasal 4 (Akun)",
        blocks: [
          {
            ol: [
              "Pengguna menggunakan Layanan dengan login menggunakan akun Apple atau Google.",
              "Pengguna dapat menghapus akunnya kapan saja di dalam Aplikasi. Saat dihapus, foto dan catatan yang diunggah ikut terhapus dan tidak dapat dikembalikan. Caranya dijelaskan di [Cara hapus akun](deleteAccount).",
              "Pemrosesan informasi pribadi mengikuti [Kebijakan Privasi](privacy).",
            ],
          },
        ],
      },
      {
        h: "Pasal 5 (Konten Pengguna)",
        blocks: [
          {
            ol: [
              "Hak atas konten yang diunggah pengguna, seperti foto, komentar, dan nama, tetap menjadi milik pengguna.",
              "Operator hanya menggunakan konten sebatas yang diperlukan untuk menyediakan Layanan (penyimpanan, menampilkannya kepada orang di grup yang sama, membuat foto kecil, dan sebagainya).",
              "Konten hanya terlihat oleh orang di grup yang sama, dan di Kantin Makan Bareng terlihat oleh orang di ruangan yang sama sebatas yang dipilih pengguna untuk ditunjukkan.",
            ],
          },
        ],
      },
      {
        h: "Pasal 6 (Kewajiban Pengguna)",
        blocks: [
          { p: "Pengguna tidak boleh mengunggah konten atau melakukan tindakan seperti berikut." },
          {
            ul: [
              "Konten cabul atau kekerasan, serta konten yang menghasut kebencian atau diskriminasi",
              "Konten yang merundung atau mencemarkan nama baik orang lain, atau melanggar informasi pribadi maupun hak atas potret orang lain",
              "Konten yang melanggar hak cipta atau hak kekayaan intelektual lain milik orang lain",
              "Tindakan yang mengganggu jalannya Layanan secara normal, atau menekan iklan berulang kali dengan cara yang tidak wajar",
            ],
          },
          {
            p: "Pengguna dapat melaporkan atau memblokir konten maupun orang yang tidak pantas di dalam Aplikasi. Operator akan memeriksa konten yang dilaporkan, dan jika melanggar pasal ini, Operator dapat menghapus konten tersebut atau membatasi penggunaan oleh pengguna yang bersangkutan.",
          },
        ],
      },
      {
        h: "Pasal 7 (Iklan)",
        blocks: [
          {
            ol: [
              "Untuk menjalankan Layanan, Operator menampilkan iklan native, iklan interstisial, dan iklan berhadiah melalui Google AdMob.",
              "Transaksi atas produk atau layanan dalam iklan terjadi antara pengguna dan pengiklan, dan Operator tidak bertanggung jawab atas isinya.",
              "Selama kamu memakai langganan berbayar dalam Pasal 11, iklan native dan iklan layar penuh tidak ditampilkan, dan manfaat yang biasanya didapat dengan menonton iklan berhadiah diberikan tanpa iklan.",
            ],
          },
        ],
      },
      {
        h: "Pasal 8 (Perubahan dan Penghentian Layanan)",
        blocks: [
          {
            ol: [
              "Layanan disediakan apa adanya, dan isinya dapat berubah atau dihentikan sesuai kebutuhan operasional maupun teknis.",
              "Jika Layanan diakhiri, sedapat mungkin kami akan memberitahukannya 30 hari sebelumnya melalui halaman ini dan Aplikasi.",
            ],
          },
        ],
      },
      {
        h: "Pasal 9 (Batasan Tanggung Jawab)",
        blocks: [
          {
            ol: [
              "Operator tidak bertanggung jawab atas isi konten yang diunggah pengguna maupun sengketa antarpengguna, kecuali jika terdapat kesengajaan atau kelalaian berat dari pihak Operator.",
              "Operator tidak bertanggung jawab atas akibat yang timbul karena notifikasi tidak masuk akibat pengaturan perangkat (notifikasi dimatikan, mode senyap, penghemat baterai, dan sebagainya).",
              "Operator tidak bertanggung jawab jika Layanan terhenti karena bencana alam atau keadaan kahar lain yang setara.",
            ],
          },
        ],
      },
      {
        h: "Pasal 10 (Penyelesaian Sengketa)",
        blocks: [
          {
            ol: [
              "Jika timbul sengketa terkait penggunaan Layanan, Operator dan pengguna akan menyelesaikannya melalui musyawarah dengan itikad baik.",
              "Jika musyawarah tidak mencapai kesepakatan, gugatan dapat diajukan ke pengadilan yang berwenang menurut Undang-Undang Hukum Acara Perdata Korea. Ketentuan ini tunduk pada hukum Republik Korea.",
            ],
          },
        ],
      },
      {
        h: "Pasal 11 (Langganan Berbayar)",
        blocks: [
          {
            ol: [
              "“Hapus iklan” adalah langganan berbayar yang diperpanjang otomatis setiap bulan. Selama berlangganan, iklan tidak ditampilkan di layar Layanan. Harga ditampilkan di layar pembelian dan dapat berbeda menurut negara dan toko aplikasi.",
              "Pembayaran dilakukan melalui Apple App Store atau Google Play. Langganan terikat pada akunmu di Layanan, sehingga jika kamu masuk dengan akun yang sama, kamu dapat memakainya tanpa iklan di perangkat mana pun, baik iOS maupun Android. Perubahan metode pembayaran, pembatalan, dan pengembalian dana dilakukan di toko tempat kamu membayar.",
              "Jika tidak dibatalkan paling lambat 24 jam sebelum periode berjalan berakhir, langganan diperpanjang otomatis untuk periode yang sama dan kamu dikenai harga langganan yang berlaku saat itu. Kamu dapat membatalkan kapan saja di pengelolaan langganan App Store atau Google Play; setelah dibatalkan, kamu tetap dapat memakainya sampai periode yang sudah dibayar berakhir.",
              "Menghapus akun di Layanan atau menghapus aplikasi tidak membatalkan langganan. Untuk berhenti, kamu harus membatalkannya sendiri di pengelolaan langganan toko.",
              "Pengembalian dana mengikuti kebijakan pengembalian dana toko tempat kamu membayar dan diajukan melalui toko tersebut. Jika hukum yang berlaku memberimu hak pembatalan atau hak serupa, Pasal ini tidak membatasinya.",
              "Jika harga atau isi langganan berubah, kamu akan diberi tahu sebelumnya sesuai prosedur yang ditetapkan toko.",
            ],
          },
        ],
      },
      {
        h: "Informasi Operator",
        blocks: [
          {
            ul: [
              "Nama usaha: 바리바리스튜디오 (Baribari Studio)",
              "Perwakilan: 고주원 (Joowon Koh)",
              "Nomor registrasi usaha: 895-14-03120",
              "Nomor laporan usaha penjualan jarak jauh: 2026-서울서초-3693",
              "Alamat: 서울특별시 서초구 바우뫼로 91, 2층 가2호 (91 Baumoe-ro, 2F Ga-2, Seocho-gu, Seoul, Republic of Korea)",
              "Kontak: [contact@joowonkoh.com](contact)",
            ],
          },
        ],
      },
    ],
  },

  deleteAccount: {
    title: "Hapus akun Makananmu, Makananku",
    description:
      "Cara menghapus akun “Makananmu, Makananku” beserta foto dan catatan makan yang sudah diunggah. Bisa langsung dihapus di dalam aplikasi, atau diminta lewat email jika kamu tidak punya aplikasinya.",
    updatedAt: "18 September 2026",
    mailSubject: "[네밥내밥] Permintaan penghapusan akun",
    sections: [
      {
        h: "Hapus langsung di aplikasi",
        blocks: [
          { p: "Ini cara tercepat. Tidak perlu menunggu permintaan diproses; akun langsung terhapus saat itu juga." },
          {
            ol: [
              "Buka “Makananmu, Makananku” lalu ketuk tab **Aku** di bagian bawah layar.",
              "Ketuk **Hapus akun**.",
              "Untuk konfirmasi, ketik **hapus**, lalu tombolnya akan aktif.",
            ],
          },
          {
            p: "Tab Aku selalu terlihat meskipun kamu belum bergabung dengan grup mana pun. Kamu tetap bisa menghapus akun walaupun baru pertama kali membuka aplikasi dan hanya login.",
          },
        ],
      },
      {
        h: "Jika tidak punya aplikasinya",
        blocks: [
          {
            p: "Jika kamu sudah ganti perangkat atau sudah menghapus aplikasinya, silakan ajukan permintaan lewat email. Kirim dari alamat email yang dipakai saat mendaftar agar identitasmu bisa diverifikasi.",
          },
          { p: "Kirim ke: [contact@joowonkoh.com](deleteMail)" },
          { p: "Permintaan akan diproses dalam 7 hari kerja dan hasilnya akan kami kabarkan lewat balasan email." },
        ],
      },
      {
        h: "Apa saja yang dihapus",
        blocks: [
          { p: "Data di bawah ini dihapus **seketika dan tidak dapat dikembalikan**." },
          {
            ul: [
              "Akun dan informasi login (alamat email, pengenal akun)",
              "Nama tampilan",
              "Semua file foto makanan yang diunggah",
              "Catatan makan beserta tanggalnya",
              "Reaksi yang kamu tinggalkan di makanan orang lain",
              "Keanggotaan grup",
              "Token notifikasi push perangkat yang disimpan untuk menerima notifikasi",
            ],
          },
          {
            p: "Grup yang kamu buat tidak hilang. Grup akan diserahkan kepada anggota yang paling lama bergabung di antara yang tersisa, dan jika tidak ada yang tersisa, grup ikut hilang. Catatan milik orang lain tidak akan ikut terhapus.",
          },
        ],
      },
      {
        h: "Berapa lama data disimpan",
        blocks: [
          {
            p: "Tidak ada masa penyimpanan terpisah. Data dihapus pada saat kamu menekan hapus. Salinan yang tersisa di media cadangan juga akan hilang paling lama dalam 30 hari, mengikuti siklus pencadangan.",
          },
        ],
      },
      {
        h: "Lihat juga",
        blocks: [{ p: "Informasi apa yang kami kumpulkan dan alasannya dijelaskan di [Kebijakan Privasi](privacy)." }],
      },
    ],
  },
};

export default id;
