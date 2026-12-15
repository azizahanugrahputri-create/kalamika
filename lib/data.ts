export type Vocabulary = {
  arabic: string;
  transliteration: string;
  meaning: string;
  example: string;
  exampleMeaning: string;
};

export type DialogueLine = {
  speaker: string;
  role: string;
  arabic: string;
  transliteration: string;
  meaning: string;
};

export type Theme = {
  id: string;
  title: string;
  arabic: string;
  subtitle: string;
  description: string;
  level: string;
  duration: string;
  icon: string;
  accent: string;
  vocabulary: Vocabulary[];
  dialogue: DialogueLine[];
};

export const themes: Theme[] = [
  {
    id: "taaruf",
    title: "Perkenalan diri",
    arabic: "التَّعَارُفُ",
    subtitle: "At-Ta'aruf",
    description: "Belajar menyapa, memperkenalkan nama, asal, dan menanyakan kabar.",
    level: "Pemula",
    duration: "10 menit",
    icon: "👋",
    accent: "mint",
    vocabulary: [
      { arabic: "السَّلَامُ عَلَيْكُمْ", transliteration: "As-salāmu 'alaikum", meaning: "Semoga keselamatan tercurah kepadamu", example: "السَّلَامُ عَلَيْكُمْ، أَنَا أَحْمَدُ", exampleMeaning: "Assalamu'alaikum, saya Ahmad." },
      { arabic: "اِسْمٌ", transliteration: "Ismun", meaning: "Nama", example: "مَا اسْمُكَ؟", exampleMeaning: "Siapa namamu?" },
      { arabic: "أَنَا", transliteration: "Anā", meaning: "Saya", example: "أَنَا مِنْ إِنْدُونِيسِيَا", exampleMeaning: "Saya dari Indonesia." },
      { arabic: "مِنْ أَيْنَ", transliteration: "Min aina", meaning: "Dari mana", example: "مِنْ أَيْنَ أَنْتَ؟", exampleMeaning: "Kamu berasal dari mana?" },
      { arabic: "تَشَرَّفْتُ بِمَعْرِفَتِكَ", transliteration: "Tasyarraftu bima'rifatik", meaning: "Senang berkenalan denganmu", example: "تَشَرَّفْتُ بِمَعْرِفَتِكَ يَا عَلِيُّ", exampleMeaning: "Senang berkenalan denganmu, Ali." },
    ],
    dialogue: [
      { speaker: "أَحْمَدُ", role: "Ahmad", arabic: "السَّلَامُ عَلَيْكُمْ", transliteration: "As-salāmu 'alaikum", meaning: "Assalamu'alaikum." },
      { speaker: "فَاطِمَةُ", role: "Fatimah", arabic: "وَعَلَيْكُمُ السَّلَامُ", transliteration: "Wa'alaikumus-salām", meaning: "Wa'alaikumussalam." },
      { speaker: "أَحْمَدُ", role: "Ahmad", arabic: "مَا اسْمُكِ؟", transliteration: "Mā ismuki?", meaning: "Siapa namamu?" },
      { speaker: "فَاطِمَةُ", role: "Fatimah", arabic: "اِسْمِي فَاطِمَةُ. وَمَا اسْمُكَ؟", transliteration: "Ismī Fāṭimah. Wa mā ismuka?", meaning: "Nama saya Fatimah. Siapa namamu?" },
      { speaker: "أَحْمَدُ", role: "Ahmad", arabic: "اِسْمِي أَحْمَدُ. تَشَرَّفْتُ بِمَعْرِفَتِكِ", transliteration: "Ismī Aḥmad. Tasyarraftu bima'rifatik", meaning: "Nama saya Ahmad. Senang berkenalan denganmu." },
    ],
  },
  {
    id: "filbait",
    title: "Aktivitas di rumah",
    arabic: "فِي الْبَيْتِ",
    subtitle: "Fil-Bait",
    description: "Menyebutkan ruangan, benda, dan kegiatan sederhana di rumah.",
    level: "Pemula",
    duration: "12 menit",
    icon: "🏠",
    accent: "peach",
    vocabulary: [
      { arabic: "بَيْتٌ", transliteration: "Baitun", meaning: "Rumah", example: "هٰذَا بَيْتِي", exampleMeaning: "Ini rumah saya." },
      { arabic: "غُرْفَةٌ", transliteration: "Ghurfatun", meaning: "Kamar", example: "غُرْفَتِي نَظِيفَةٌ", exampleMeaning: "Kamar saya bersih." },
      { arabic: "مَطْبَخٌ", transliteration: "Maṭbakhun", meaning: "Dapur", example: "أُمِّي فِي الْمَطْبَخِ", exampleMeaning: "Ibu saya berada di dapur." },
      { arabic: "أَكَلَ", transliteration: "Akala", meaning: "Makan", example: "أَكَلْتُ الْفُطُورَ", exampleMeaning: "Saya sudah makan sarapan." },
      { arabic: "نَظَّفَ", transliteration: "Naẓẓafa", meaning: "Membersihkan", example: "أُنَظِّفُ غُرْفَتِي", exampleMeaning: "Saya membersihkan kamar saya." },
    ],
    dialogue: [
      { speaker: "مَرْيَمُ", role: "Maryam", arabic: "أَيْنَ أُمُّكِ؟", transliteration: "Aina ummuki?", meaning: "Di mana ibumu?" },
      { speaker: "عَائِشَةُ", role: "Aisyah", arabic: "هِيَ فِي الْمَطْبَخِ", transliteration: "Hiya fil-maṭbakhi", meaning: "Beliau berada di dapur." },
      { speaker: "مَرْيَمُ", role: "Maryam", arabic: "مَاذَا تَفْعَلُ؟", transliteration: "Māżā taf'alu?", meaning: "Apa yang sedang beliau lakukan?" },
      { speaker: "عَائِشَةُ", role: "Aisyah", arabic: "هِيَ تُحَضِّرُ الطَّعَامَ", transliteration: "Hiya tuḥaḍḍiruṭ-ṭa'āma", meaning: "Beliau sedang menyiapkan makanan." },
    ],
  },
  {
    id: "madrasah",
    title: "Di sekolah",
    arabic: "فِي الْمَدْرَسَةِ",
    subtitle: "Fil-Madrasah",
    description: "Berbicara tentang pelajaran, guru, kelas, dan perlengkapan sekolah.",
    level: "Pemula",
    duration: "12 menit",
    icon: "🎒",
    accent: "lavender",
    vocabulary: [
      { arabic: "مَدْرَسَةٌ", transliteration: "Madrasatun", meaning: "Sekolah", example: "أَذْهَبُ إِلَى الْمَدْرَسَةِ", exampleMeaning: "Saya pergi ke sekolah." },
      { arabic: "مُعَلِّمٌ", transliteration: "Mu'allimun", meaning: "Guru laki-laki", example: "مُعَلِّمِي طَيِّبٌ", exampleMeaning: "Guru saya baik." },
      { arabic: "فَصْلٌ", transliteration: "Faṣlun", meaning: "Kelas", example: "هٰذَا فَصْلِي", exampleMeaning: "Ini kelas saya." },
      { arabic: "كِتَابٌ", transliteration: "Kitābun", meaning: "Buku", example: "عِنْدِي كِتَابٌ جَدِيدٌ", exampleMeaning: "Saya punya buku baru." },
      { arabic: "دَرْسٌ", transliteration: "Darsun", meaning: "Pelajaran", example: "دَرْسُ اللُّغَةِ الْعَرَبِيَّةِ سَهْلٌ", exampleMeaning: "Pelajaran bahasa Arab itu mudah." },
    ],
    dialogue: [
      { speaker: "عُمَرُ", role: "Umar", arabic: "مَتَى تَذْهَبُ إِلَى الْمَدْرَسَةِ؟", transliteration: "Matā tażhabu ilal-madrasah?", meaning: "Kapan kamu pergi ke sekolah?" },
      { speaker: "خَالِدٌ", role: "Khalid", arabic: "أَذْهَبُ فِي السَّاعَةِ السَّابِعَةِ", transliteration: "Ażhabu fis-sā'atis-sābi'ah", meaning: "Saya pergi pukul tujuh." },
      { speaker: "عُمَرُ", role: "Umar", arabic: "مَا دَرْسُكَ الْمُفَضَّلُ؟", transliteration: "Mā darsukal-mufaḍḍal?", meaning: "Apa pelajaran favoritmu?" },
      { speaker: "خَالِدٌ", role: "Khalid", arabic: "أُحِبُّ دَرْسَ اللُّغَةِ الْعَرَبِيَّةِ", transliteration: "Uḥibbu darsal-lughatil-'arabiyyah", meaning: "Saya suka pelajaran bahasa Arab." },
    ],
  },
  {
    id: "suq",
    title: "Berbelanja di pasar",
    arabic: "فِي السُّوقِ",
    subtitle: "Fis-Suq",
    description: "Menanyakan harga, menyebut barang, dan melakukan transaksi sederhana.",
    level: "Pemula",
    duration: "10 menit",
    icon: "🛍️",
    accent: "yellow",
    vocabulary: [
      { arabic: "سُوقٌ", transliteration: "Sūqun", meaning: "Pasar", example: "أَذْهَبُ إِلَى السُّوقِ", exampleMeaning: "Saya pergi ke pasar." },
      { arabic: "بِكَمْ", transliteration: "Bikam", meaning: "Berapa harganya", example: "بِكَمْ هٰذَا؟", exampleMeaning: "Berapa harga ini?" },
      { arabic: "رَخِيصٌ", transliteration: "Rakhīṣun", meaning: "Murah", example: "هٰذَا رَخِيصٌ", exampleMeaning: "Ini murah." },
      { arabic: "غَالٍ", transliteration: "Ghālin", meaning: "Mahal", example: "هٰذَا غَالٍ جِدًّا", exampleMeaning: "Ini sangat mahal." },
      { arabic: "أُرِيدُ", transliteration: "Urīdu", meaning: "Saya ingin", example: "أُرِيدُ كِيلُو تُفَّاحٍ", exampleMeaning: "Saya ingin satu kilogram apel." },
    ],
    dialogue: [
      { speaker: "الْبَائِعُ", role: "Penjual", arabic: "مَرْحَبًا، مَاذَا تُرِيدُ؟", transliteration: "Marḥaban, māżā turīdu?", meaning: "Selamat datang, apa yang Anda inginkan?" },
      { speaker: "الْمُشْتَرِي", role: "Pembeli", arabic: "أُرِيدُ كِيلُو تُفَّاحٍ", transliteration: "Urīdu kīlū tuffāḥin", meaning: "Saya ingin satu kilogram apel." },
      { speaker: "الْبَائِعُ", role: "Penjual", arabic: "بِكَمْ؟", transliteration: "Bikam?", meaning: "Berapa banyak?" },
      { speaker: "الْمُشْتَرِي", role: "Pembeli", arabic: "بِكَمْ هٰذَا؟", transliteration: "Bikam hāżā?", meaning: "Berapa harga ini?" },
    ],
  },
  {
    id: "matham",
    title: "Di restoran",
    arabic: "فِي الْمَطْعَمِ",
    subtitle: "Fil-Maṭ'am",
    description: "Memesan makanan dan minuman serta menyampaikan kebutuhan sederhana.",
    level: "Pemula",
    duration: "10 menit",
    icon: "🍽️",
    accent: "blue",
    vocabulary: [
      { arabic: "مَطْعَمٌ", transliteration: "Maṭ'amun", meaning: "Restoran", example: "هٰذَا مَطْعَمٌ جَمِيلٌ", exampleMeaning: "Ini restoran yang bagus." },
      { arabic: "قَائِمَةُ الطَّعَامِ", transliteration: "Qā'imatuṭ-ṭa'ām", meaning: "Menu makanan", example: "أَيْنَ قَائِمَةُ الطَّعَامِ؟", exampleMeaning: "Di mana menu makanannya?" },
      { arabic: "مَاءٌ", transliteration: "Mā'un", meaning: "Air", example: "أُرِيدُ مَاءً", exampleMeaning: "Saya ingin air." },
      { arabic: "لَذِيذٌ", transliteration: "Lażīżun", meaning: "Lezat", example: "الطَّعَامُ لَذِيذٌ", exampleMeaning: "Makanannya lezat." },
      { arabic: "الْحِسَابُ", transliteration: "Al-ḥisāb", meaning: "Tagihan", example: "مِنْ فَضْلِكَ، الْحِسَابُ", exampleMeaning: "Tolong, tagihannya." },
    ],
    dialogue: [
      { speaker: "النَّادِلُ", role: "Pelayan", arabic: "مَاذَا تُرِيدُ أَنْ تَطْلُبَ؟", transliteration: "Māżā turīdu an taṭluba?", meaning: "Apa yang ingin Anda pesan?" },
      { speaker: "الزَّبُونُ", role: "Pelanggan", arabic: "أُرِيدُ أَرُزًّا وَدَجَاجًا", transliteration: "Urīdu aruzzan wa dajājan", meaning: "Saya ingin nasi dan ayam." },
      { speaker: "النَّادِلُ", role: "Pelayan", arabic: "هَلْ تُرِيدُ شَيْئًا لِلشُّرْبِ؟", transliteration: "Hal turīdu syai'an lisy-syurbi?", meaning: "Apakah Anda ingin sesuatu untuk diminum?" },
      { speaker: "الزَّبُونُ", role: "Pelanggan", arabic: "نَعَمْ، أُرِيدُ مَاءً مِنْ فَضْلِكَ", transliteration: "Na'am, urīdu mā'an min faḍlik", meaning: "Ya, saya ingin air, tolong." },
    ],
  },
  {
    id: "jamiah",
    title: "Di kampus",
    arabic: "فِي الْجَامِعَةِ",
    subtitle: "Fil-Jāmi'ah",
    description: "Berkenalan dengan teman kuliah dan membicarakan jurusan serta jadwal.",
    level: "Pemula",
    duration: "12 menit",
    icon: "🎓",
    accent: "coral",
    vocabulary: [
      { arabic: "جَامِعَةٌ", transliteration: "Jāmi'atun", meaning: "Universitas", example: "أَدْرُسُ فِي الْجَامِعَةِ", exampleMeaning: "Saya belajar di universitas." },
      { arabic: "طَالِبٌ", transliteration: "Ṭālibun", meaning: "Mahasiswa laki-laki", example: "أَنَا طَالِبٌ", exampleMeaning: "Saya seorang mahasiswa." },
      { arabic: "قِسْمٌ", transliteration: "Qismun", meaning: "Jurusan", example: "مَا قِسْمُكَ؟", exampleMeaning: "Apa jurusanmu?" },
      { arabic: "مُحَاضَرَةٌ", transliteration: "Muḥāḍaratun", meaning: "Perkuliahan", example: "عِنْدِي مُحَاضَرَةٌ صَبَاحًا", exampleMeaning: "Saya ada kuliah pada pagi hari." },
      { arabic: "مَكْتَبَةٌ", transliteration: "Maktabatun", meaning: "Perpustakaan", example: "أَذْهَبُ إِلَى الْمَكْتَبَةِ", exampleMeaning: "Saya pergi ke perpustakaan." },
    ],
    dialogue: [
      { speaker: "سَلْمَانُ", role: "Salman", arabic: "فِي أَيِّ قِسْمٍ تَدْرُسُ؟", transliteration: "Fī ayyi qismin tadrusu?", meaning: "Di jurusan apa kamu belajar?" },
      { speaker: "حَسَنٌ", role: "Hasan", arabic: "أَدْرُسُ فِي قِسْمِ اللُّغَةِ الْعَرَبِيَّةِ", transliteration: "Adrusu fī qisamil-lughatil-'arabiyyah", meaning: "Saya belajar di jurusan bahasa Arab." },
      { speaker: "سَلْمَانُ", role: "Salman", arabic: "مَتَى مُحَاضَرَتُكَ؟", transliteration: "Matā muḥāḍaratuka?", meaning: "Kapan perkuliahanmu?" },
      { speaker: "حَسَنٌ", role: "Hasan", arabic: "مُحَاضَرَتِي فِي الصَّبَاحِ", transliteration: "Muḥāḍaratī fiṣ-ṣabāḥ", meaning: "Perkuliahan saya pada pagi hari." },
    ],
  },
];
