const recipes = [
  {
    title: "Rendang Daging Sapi",
    description:
      "Rendang adalah masakan daging asli Indonesia yang berasal dari Minangkabau. Masakan ini dihasilkan dari proses memasak suhu rendah dalam waktu lama menggunakan aneka rempah-rempah dan santan.",
    image:
      "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=800&q=80", // Beef Stew closer to Rendang
    duration: 120,
    difficulty: "Sulit",
    category: "Lauk",
    ingredients: [
      "1 kg daging sapi",
      "3 butir kelapa, parut dan peras santannya",
      "4 lembar daun jeruk",
      "2 batang serai, memarkan",
      "2 butir asam kandis",
      "100ml minyak goreng",
      "Garam secukupnya",
    ],
    steps: [
      "Potong daging sapi sesuai selera.",
      "Haluskan bumbu (bawang merah, bawang putih, cabai, jahe, lengkuas).",
      "Tumis bumbu halus hingga harum, masukkan daun jeruk, serai, dan asam kandis.",
      "Masukkan daging, aduk rata hingga berubah warna.",
      "Tuangkan santan, masak dengan api kecil sambil terus diaduk hingga santan mengering dan berminyak.",
      "Angkat dan sajikan.",
    ],
    videoUrl: "https://www.youtube.com/watch?v=kYc9t6r_oIs",
  },
  {
    title: "Bolu Kukus Pandan",
    description:
      "Bolu kukus pandan yang lembut, mekar, dan wangi pandan asli. Cocok untuk teman minum teh sore hari atau acara keluarga.",
    image:
      "https://images.unsplash.com/photo-1509482560494-4126f8225994?auto=format&fit=crop&w=800&q=80",
    duration: 45,
    difficulty: "Mudah",
    category: "Kue",
    ingredients: [
      "200 gr tepung terigu",
      "200 gr gula pasir",
      "2 butir telur",
      "1 sdt SP",
      "200 ml santan/susu cair",
      "Pasta pandan secukupnya",
    ],
    steps: [
      "Mixer gula, telur, dan SP dengan kecepatan tinggi hingga mengembang putih kental berjejak.",
      "Masukkan tepung terigu dan santan bergantian dengan mixer kecepatan rendah.",
      "Tambahkan pasta pandan, aduk rata.",
      "Panaskan kukusan, bungkus tutup dengan serbet.",
      "Tuang adonan ke cetakan bolu kukus yang sudah dialasi paper cup.",
      "Kukus selama 15-20 menit dengan api besar. Jangan buka tutup sebelum matang.",
    ],
    videoUrl: "https://www.youtube.com/watch?v=example",
  },
  {
    title: "Es Cendol Dawet",
    description:
      "Minuman segar khas Indonesia yang terbuat dari tepung beras/hunkwe dengan santan dan gula merah cair. Sangat menyegarkan dinikmati saat cuaca panas.",
    image:
      "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80",
    duration: 30,
    difficulty: "Sedang",
    category: "Minuman",
    ingredients: [
      "100 gr tepung beras",
      "50 gr tepung sagu",
      "600 ml air pandan suji",
      "1/2 sdt garam",
      "Santan kental masak dengan daun pandan",
      "Sirup gula merah (gula merah + air + daun pandan)",
      "Es batu secukupnya",
    ],
    steps: [
      "Campur tepung beras, tepung sagu, air pandan, dan garam. Masak sambil diaduk hingga meletup-letup dan matang.",
      "Siapkan baskom berisi air es. Cetak adonan cendol menggunakan cetakan cendol, biarkan jatuh ke air es.",
      "Tiriskan cendol.",
      "Sajikan cendol di gelas, beri es batu, siram dengan santan dan sirup gula merah.",
    ],
    videoUrl: "https://www.youtube.com/watch?v=example",
  },
  {
    title: "Ayam Geprek Sambal Bawang",
    description:
      "Ayam goreng tepung yang digeprek dengan sambal bawang pedas nampol. Menu favorit anak muda masa kini.",
    image:
      "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80",
    duration: 60,
    difficulty: "Mudah",
    category: "Lauk",
    ingredients: [
      "500 gr ayam potong",
      "Tepung bumbu serbaguna",
      "Air es secukupnya",
      "Minyak untuk menggoreng",
      "Bahan Sambal: 15 cabai rawit merah, 3 siung bawang putih, garam, gula, minyak panas",
    ],
    steps: [
      "Cuci bersih ayam. Balur dengan adonan tepung basah, lalu gulingkan ke tepung kering.",
      "Goreng ayam dalam minyak panas banyak (deep fry) hingga matang keemasan. Angkat.",
      "Ulek kasar cabai rawit, bawang putih, garam, dan gula.",
      "Siram sambal dengan sedikit minyak panas bekas menggoreng ayam.",
      "Letakkan ayam goreng di atas cobek, geprek/tekan hingga hancur dan tercampur sambal.",
    ],
    videoUrl: "https://www.youtube.com/watch?v=example",
  },
  {
    title: "Klepon Gula Merah",
    description:
      "Jajanan pasar tradisional berbentuk bola-bola hijau berisi gula merah cair dan dibalur kelapa parut.",
    image:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80", // Green dessert/Pandan
    duration: 45,
    difficulty: "Sedang",
    category: "Jajanan",
    ingredients: [
      "250 gr tepung ketan",
      "50 gr tepung beras",
      "Air pandan secukupnya",
      "Gula merah sisir halus",
      "Kelapa parut kukus dengan sedikit garam",
    ],
    steps: [
      "Campur tepung ketan dan tepung beras. Tuang air pandan sedikit demi sedikit sambil diuleni hingga bisa dipulung.",
      "Ambil sedikit adonan, pipihkan, isi dengan gula merah sisir. Bulatkan kembali.",
      "Rebus dalam air mendidih. Jika mengapung tanda sudah matang. Angkat.",
      "Gulingkan klepon hangat ke dalam kelapa parut.",
    ],
    videoUrl: "https://www.youtube.com/watch?v=example",
  },
  {
    title: "Jus Alpukat",
    description:
      "Minuman jus alpukat kental dengan tambahan susu kental manis coklat yang lezat.",
    image:
      "https://images.unsplash.com/photo-1601039641847-7857b994d704?auto=format&fit=crop&w=800&q=80",
    duration: 10,
    difficulty: "Mudah",
    category: "Minuman",
    ingredients: [
      "2 buah alpukat matang",
      "2 sdm gula pasir",
      "100 ml air matang",
      "Susu kental manis coklat",
      "Es batu secukupnya",
    ],
    steps: [
      "Kerok daging buah alpukat.",
      "Masukkan alpukat, gula pasir, air, dan es batu ke dalam blender. Blender hingga halus.",
      "Siapkan gelas, hias dinding gelas dengan susu kental manis coklat.",
      "Tuang jus alpukat ke dalam gelas. Sajikan.",
    ],
    videoUrl: "https://www.youtube.com/watch?v=example",
  },
];

module.exports = recipes;
