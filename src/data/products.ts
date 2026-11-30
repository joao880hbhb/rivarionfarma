export type CategoryId = 'ethical' | 'otc' | 'supplements' | 'skincare'

export interface Category {
  id: CategoryId
  name: string
  short: string
  description: string
  icon: string
}

export interface Product {
  id: string
  name: string
  category: CategoryId
  type: string
  description: string
  composition: string
  indication: string
  dosage: string
  storage: string
  photo: string
}

export const categories: Category[] = [
  {
    id: 'ethical',
    name: 'Obat Resep (Ethical Products)',
    short: 'Obat Resep',
    description: 'Obat keras yang penggunaannya mengikuti resep dan penilaian dokter.',
    icon: 'stethoscope',
  },
  {
    id: 'otc',
    name: 'Obat Bebas dan Obat Bebas Terbatas (OTC Products)',
    short: 'Obat Bebas & Terbatas',
    description: 'Obat bebas dan obat bebas terbatas untuk perawatan mandiri sesuai petunjuk.',
    icon: 'pill',
  },
  {
    id: 'supplements',
    name: 'Produk Suplemen Kesehatan (Health Supplements)',
    short: 'Suplemen Kesehatan',
    description: 'Suplemen vitamin dan mineral untuk mendukung kebutuhan harian.',
    icon: 'heart-pulse',
  },
  {
    id: 'skincare',
    name: 'Produk Perawatan Kulit (Personal Care & Skincare)',
    short: 'Perawatan Kulit',
    description: 'Produk perawatan kulit dan kosmetik untuk penggunaan luar.',
    icon: 'sparkles',
  },
]

/* Foto asli dari folder publik. Placeholder per kategori dipakai jika foto
   produk belum tersedia. */
const categoryPhotos: Record<CategoryId, string> = {
  ethical: '/products/ethical.svg',
  otc: '/products/otc.svg',
  supplements: '/products/supplements.svg',
  skincare: '/products/skincare.svg',
}

const ethicalDir = '/Obat Resep (Ethical Product)'
const otcDir = '/Obat Bebas dan Obat Bebas Terbatas (OTC Product)'
const supplementDir = '/Suplemen & Vitamin'
const skinDir = '/Perawatan Kulit-20261128T054631Z-1-001/Perawatan Kulit'

const productPhotos: Record<string, string> = {
  // Obat bebas & obat bebas terbatas
  'paracetamol-500-mg': `${otcDir}/Paracetamol tablet 500 mg.jpg`,
  rivaracid: `${otcDir}/Rivaracid.jpg`,
  rivoralit: `${otcDir}/Rivoralit.jpg`,
  rivacalam: `${skinDir}/Rivacalam.jpg`,
  'glycerin-suppository': `${otcDir}/Glyserin.jpg`,
  'paracetamol-syrup': `${otcDir}/Rivamol.jpg`,
  'vitamin-c-500-mg': `${supplementDir}/Vitamin C.jpg`,
  'rivacough-dm': `${otcDir}/Rivacough.jpg`,
  'bromhexine-hcl-8-mg': `${otcDir}/Bromhexin.jpg`,
  'ctm-4-mg': `${otcDir}/Ctm.jpg`,
  rivadine: `${skinDir}/Rivadine.jpg`,
  'guaifenesin-syrup': `${otcDir}/Rivafenesin.jpg`,
  rivanasal: `${otcDir}/Rivanasal.jpg`,

  // Obat resep
  'rivax-10-mg': `${ethicalDir}/Rivax.jpg`,
  'amlodipine-5-mg': `${ethicalDir}/Amlodipin.jpg`,
  'metformin-500-mg': `${ethicalDir}/Metformin.jpg`,
  'omeprazole-20-mg': `${ethicalDir}/Omeprazole.jpg`,
  rivaket: `${ethicalDir}/Rivaket.jpg`,
  rivaflex: `${ethicalDir}/Rivaflex.jpg`,
  'chloramphenicol-0-5': `${ethicalDir}/Rivachlor (Kloramfenikol).jpg`,
  'cefadroxil-500-mg': `${ethicalDir}/Cefadroxil.jpg`,

  // Suplemen vitamin
  'riv-d3-1000-iu': `${supplementDir}/Riv d3.jpg`,
  rivabion: `${supplementDir}/Rivabion tablet.jpg`,
  'rivabion-vitamin-b-complex': `${supplementDir}/Rivabion_.jpg`,
  rivamult: `${supplementDir}/Rivamult.jpg`,
  'rivatoc-e': `${supplementDir}/Rivatoc e.jpg`,

  // Perawatan kulit
  'rivaskin-moisturizing-lotion': `${skinDir}/Rivaskin.jpg`,
  'rivasun-sunscreen-spf-30': `${skinDir}/Rivasun.jpg`,
  'rivaclean-facial-wash': `${skinDir}/rivaclean.jpg`,
  'rivahand-cream': `${skinDir}/Rivahand.jpg`,
}

export const fallbackPhotoFor = (category: CategoryId) => encodeURI(categoryPhotos[category])

const productPhotoUrl = (id: string, category: CategoryId) =>
  productPhotos[id] ? encodeURI(productPhotos[id]) : fallbackPhotoFor(category)

const rawProducts: Omit<Product, 'photo'>[] = [
  {
    id: 'paracetamol-500-mg',
    name: 'Paracetamol 500 mg',
    category: 'otc',
    type: 'Obat bebas',
    description: 'Paracetamol 500 mg merupakan obat analgesik dan antipiretik dalam bentuk tablet.',
    composition: 'Paracetamol 500 mg per tablet.',
    indication: 'Digunakan untuk membantu meredakan nyeri ringan hingga sedang dan menurunkan demam.',
    dosage: 'Dewasa: 1 tablet bila diperlukan dengan interval sesuai petunjuk pada kemasan. Hindari penggunaan melebihi dosis maksimum harian dan jangan digunakan bersama produk lain yang juga mengandung paracetamol tanpa memperhitungkan total dosis.',
    storage: 'Simpan pada suhu ruang, terlindung dari kelembapan dan sinar matahari langsung.',
  },
  {
    id: 'rivaracid',
    name: 'Rivaracid',
    category: 'otc',
    type: 'Obat bebas',
    description: 'Rivaracid merupakan sediaan suspensi oral antasida yang diformulasikan untuk membantu meredakan gejala kelebihan asam lambung.',
    composition: 'Aluminium hidroksida, magnesium hidroksida, simetikon, dan bahan tambahan yang sesuai.',
    indication: 'Antasida untuk membantu meredakan gejala akibat kelebihan asam lambung, seperti rasa perih dan kembung.',
    dosage: 'Kocok sebelum digunakan. Gunakan sesuai dosis pada etiket atau petunjuk tenaga kesehatan.',
    storage: 'Simpan pada suhu ruang sesuai ketentuan label. Tutup rapat setelah digunakan.',
  },
  {
    id: 'rivoralit',
    name: 'Rivoralit',
    category: 'otc',
    type: 'Obat bebas',
    description: 'Rivoralit merupakan serbuk oralit yang dilarutkan dalam air sebelum digunakan untuk membantu mengganti cairan dan elektrolit.',
    composition: 'Glukosa anhidrat, natrium klorida, kalium klorida, dan natrium sitrat dengan komposisi sesuai formula oralit.',
    indication: 'Membantu mengganti cairan dan elektrolit yang hilang akibat diare atau kondisi kehilangan cairan lainnya.',
    dosage: 'Larutkan satu sachet ke dalam volume air matang sesuai petunjuk pada kemasan. Gunakan larutan sesuai kebutuhan dan jangan mengubah volume pelarut.',
    storage: 'Simpan serbuk dalam kemasan tertutup, di tempat kering dan terlindung dari kelembapan.',
  },
  {
    id: 'rivacalam',
    name: 'Rivacalam',
    category: 'skincare',
    type: 'Perawatan kulit',
    description: 'Rivacalam merupakan losion kalamin untuk pemakaian luar yang memberikan sensasi menyejukkan pada kulit.',
    composition: 'Kalamin, bahan pembawa losion, dan bahan tambahan yang sesuai.',
    indication: 'Membantu meredakan rasa gatal ringan dan memberikan sensasi menyejukkan pada kulit.',
    dosage: 'Kocok sebelum digunakan. Oleskan tipis pada area kulit yang membutuhkan. Hindari kontak dengan mata dan membran mukosa.',
    storage: 'Simpan pada suhu ruang, tertutup rapat, dan terlindung dari panas berlebih.',
  },
  {
    id: 'glycerin-suppository',
    name: 'Glycerin Suppository',
    category: 'otc',
    type: 'Obat bebas',
    description: 'Glycerin Suppository merupakan sediaan supositoria yang digunakan melalui rektum untuk membantu mengatasi konstipasi.',
    composition: 'Gliserin sebagai zat aktif dengan basis supositoria yang sesuai.',
    indication: 'Digunakan sebagai pencahar untuk membantu mengatasi konstipasi sesekali.',
    dosage: 'Digunakan melalui rektum sesuai petunjuk pada kemasan atau arahan tenaga kesehatan. Jangan digunakan secara berulang dalam jangka panjang tanpa konsultasi.',
    storage: 'Simpan sesuai ketentuan stabilitas produk, terlindung dari panas agar bentuk sediaan tidak melunak.',
  },
  {
    id: 'paracetamol-syrup',
    name: 'Paracetamol Syrup',
    category: 'otc',
    type: 'Obat bebas',
    description: 'Paracetamol Syrup merupakan sediaan cair oral yang mengandung paracetamol untuk membantu meredakan demam dan nyeri.',
    composition: 'Paracetamol 120 mg/5 mL serta bahan pemanis, pengawet, perisa, dan pembawa yang sesuai.',
    indication: 'Membantu meredakan nyeri ringan hingga sedang dan menurunkan demam.',
    dosage: 'Gunakan berdasarkan usia atau berat badan sesuai petunjuk pada kemasan atau arahan tenaga kesehatan. Gunakan alat takar yang tersedia.',
    storage: 'Simpan pada suhu ruang sesuai label. Tutup rapat setelah digunakan.',
  },
  {
    id: 'vitamin-c-500-mg',
    name: 'Vitamin C 500 mg',
    category: 'supplements',
    type: 'Suplemen vitamin',
    description: 'Vitamin C 500 mg merupakan suplemen asam askorbat dalam bentuk tablet effervescent yang dilarutkan dalam air sebelum diminum.',
    composition: 'Asam askorbat 500 mg per tablet effervescent serta bahan pembentuk effervesen dan perisa.',
    indication: 'Membantu memenuhi kebutuhan vitamin C dan mendukung fungsi normal sistem imun.',
    dosage: 'Larutkan satu tablet dalam segelas air hingga seluruh tablet larut, kemudian minum. Ikuti aturan penggunaan pada kemasan.',
    storage: 'Simpan dalam tube tertutup rapat, di tempat kering dan terlindung dari kelembapan.',
  },
  {
    id: 'rivacough-dm',
    name: 'Rivacough DM',
    category: 'otc',
    type: 'Obat bebas terbatas',
    description: 'Rivacough DM merupakan sediaan sirup yang mengandung dekstrometorfan untuk membantu meredakan batuk kering.',
    composition: 'Dekstrometorfan HBr dengan bahan pembawa, pemanis, pengawet, dan perisa yang sesuai.',
    indication: 'Membantu meredakan batuk kering atau batuk tidak berdahak.',
    dosage: 'Gunakan sesuai dosis pada etiket dan batas usia yang tercantum. Tidak digunakan untuk batuk berdahak tanpa arahan tenaga kesehatan.',
    storage: 'Simpan pada suhu ruang, tutup rapat, dan jauhkan dari jangkauan anak-anak.',
  },
  {
    id: 'bromhexine-hcl-8-mg',
    name: 'Bromhexine HCl 8 mg',
    category: 'otc',
    type: 'Obat bebas terbatas',
    description: 'Bromhexine HCl 8 mg merupakan sediaan tablet yang mengandung bromheksin sebagai mukolitik.',
    composition: 'Bromheksin hidroklorida 8 mg per tablet.',
    indication: 'Membantu mengencerkan dahak sehingga lebih mudah dikeluarkan pada kondisi batuk berdahak.',
    dosage: 'Gunakan sesuai petunjuk pada kemasan atau arahan tenaga kesehatan.',
    storage: 'Simpan pada suhu ruang, terlindung dari kelembapan dan cahaya langsung.',
  },
  {
    id: 'ctm-4-mg',
    name: 'CTM 4 mg',
    category: 'otc',
    type: 'Obat bebas terbatas',
    description: 'CTM 4 mg merupakan sediaan tablet antihistamin yang mengandung klorfeniramin maleat.',
    composition: 'Klorfeniramin maleat 4 mg per tablet.',
    indication: 'Membantu meredakan gejala alergi, seperti bersin, pilek alergi, dan gatal-gatal.',
    dosage: 'Gunakan sesuai petunjuk pada kemasan atau arahan tenaga kesehatan. Obat dapat menyebabkan kantuk; hindari mengemudi apabila mengantuk.',
    storage: 'Simpan pada suhu ruang, dalam kemasan tertutup dan terlindung dari cahaya.',
  },
  {
    id: 'rivadine',
    name: 'Rivadine',
    category: 'skincare',
    type: 'Perawatan kulit',
    description: 'Rivadine merupakan larutan povidon iodin untuk antisepsis kulit dan pemakaian luar.',
    composition: 'Povidon iodin 10% dalam basis larutan topikal.',
    indication: 'Antiseptik untuk membantu mengurangi mikroorganisme pada kulit sebelum tindakan atau untuk penggunaan luar sesuai petunjuk.',
    dosage: 'Oleskan pada area kulit yang memerlukan antisepsis sesuai petunjuk penggunaan. Hanya untuk pemakaian luar.',
    storage: 'Simpan pada suhu ruang, tertutup rapat, dan terlindung dari cahaya langsung.',
  },
  {
    id: 'guaifenesin-syrup',
    name: 'Guaifenesin Syrup',
    category: 'otc',
    type: 'Obat bebas terbatas',
    description: 'Guaifenesin Syrup merupakan sediaan sirup ekspektoran untuk membantu pengeluaran dahak.',
    composition: 'Guaifenesin dengan bahan pembawa, pemanis, pengawet, dan perisa yang sesuai.',
    indication: 'Ekspektoran untuk membantu mengencerkan dahak pada batuk berdahak.',
    dosage: 'Gunakan sesuai dosis pada etiket atau arahan tenaga kesehatan. Gunakan alat takar untuk memperoleh dosis yang tepat.',
    storage: 'Simpan pada suhu ruang dan tutup rapat setelah digunakan.',
  },
  {
    id: 'rivanasal',
    name: 'Rivanasal',
    category: 'otc',
    type: 'Obat bebas terbatas',
    description: 'Rivanasal merupakan sediaan semprot hidung yang mengandung oksimetazolin untuk membantu meredakan hidung tersumbat.',
    composition: 'Oksimetazolin hidroklorida dalam larutan semprot hidung dengan bahan tambahan yang sesuai.',
    indication: 'Membantu meredakan hidung tersumbat untuk penggunaan jangka pendek.',
    dosage: 'Semprotkan ke rongga hidung sesuai petunjuk pada kemasan. Hindari penggunaan lebih lama dari yang dianjurkan karena dapat menyebabkan hidung tersumbat berulang.',
    storage: 'Simpan pada suhu ruang, tutup pelindung terpasang, dan jaga ujung semprot tetap bersih.',
  },
  {
    id: 'rivax-10-mg',
    name: 'Rivax 10 mg',
    category: 'ethical',
    type: 'Obat keras',
    description: 'Rivax 10 mg merupakan tablet salut selaput yang mengandung rivaroksaban sebagai antikoagulan.',
    composition: 'Rivaroksaban 10 mg per tablet salut selaput.',
    indication: 'Antikoagulan untuk indikasi pencegahan atau penanganan tromboemboli sesuai penilaian dokter dan persetujuan indikasi produk.',
    dosage: 'Diminum sesuai dosis dan jadwal yang ditetapkan dokter. Jangan memulai, menghentikan, atau mengubah dosis tanpa konsultasi dokter.',
    storage: 'Simpan pada suhu ruang sesuai ketentuan label, terlindung dari kelembapan.',
  },
  {
    id: 'amlodipine-5-mg',
    name: 'Amlodipine 5 mg',
    category: 'ethical',
    type: 'Obat keras',
    description: 'Amlodipine 5 mg merupakan sediaan tablet yang mengandung amlodipin untuk terapi sesuai resep dokter.',
    composition: 'Amlodipin 5 mg per tablet.',
    indication: 'Digunakan untuk membantu mengendalikan tekanan darah tinggi dan kondisi angina sesuai diagnosis dokter.',
    dosage: 'Diminum sesuai dosis dan jadwal yang ditetapkan dokter.',
    storage: 'Simpan pada suhu ruang, terlindung dari kelembapan dan cahaya langsung.',
  },
  {
    id: 'metformin-500-mg',
    name: 'Metformin 500 mg',
    category: 'ethical',
    type: 'Obat keras',
    description: 'Metformin 500 mg merupakan sediaan tablet yang mengandung metformin hidroklorida untuk membantu pengendalian glukosa darah.',
    composition: 'Metformin hidroklorida 500 mg per tablet.',
    indication: 'Digunakan untuk membantu mengendalikan kadar glukosa darah pada pasien diabetes melitus tipe 2 sesuai arahan dokter.',
    dosage: 'Diminum sesuai dosis dokter, umumnya bersama atau setelah makan sesuai bentuk sediaan dan petunjuk produk.',
    storage: 'Simpan pada suhu ruang, dalam kemasan tertutup dan terlindung dari kelembapan.',
  },
  {
    id: 'omeprazole-20-mg',
    name: 'Omeprazole 20 mg',
    category: 'ethical',
    type: 'Obat keras',
    description: 'Omeprazole 20 mg merupakan kapsul lepas tunda yang mengandung omeprazol untuk menurunkan produksi asam lambung.',
    composition: 'Omeprazol 20 mg dalam bentuk kapsul lepas tunda dengan bahan tambahan yang sesuai.',
    indication: 'Menurunkan produksi asam lambung pada kondisi seperti refluks gastroesofageal dan tukak lambung sesuai diagnosis dokter.',
    dosage: 'Diminum sesuai petunjuk dokter. Kapsul ditelan utuh dan tidak dikunyah atau dihancurkan.',
    storage: 'Simpan pada suhu ruang sesuai label, terlindung dari kelembapan.',
  },
  {
    id: 'rivaket',
    name: 'Rivaket',
    category: 'ethical',
    type: 'Obat keras',
    description: 'Rivaket merupakan sediaan krim antijamur untuk pemakaian luar.',
    composition: 'Ketokonazol 2% dalam basis krim topikal.',
    indication: 'Antijamur untuk membantu mengatasi infeksi jamur kulit yang sesuai dengan indikasi produk.',
    dosage: 'Oleskan tipis pada area yang terinfeksi sesuai resep atau petunjuk tenaga kesehatan. Hindari kontak dengan mata.',
    storage: 'Simpan pada suhu ruang, tutup rapat, dan hindari paparan panas berlebih.',
  },
  {
    id: 'rivaflex',
    name: 'Rivaflex',
    category: 'ethical',
    type: 'Obat keras',
    description: 'Rivaflex merupakan sediaan gel topikal yang mengandung diklofenak natrium.',
    composition: 'Diklofenak natrium 1% dalam basis gel topikal.',
    indication: 'Membantu meredakan nyeri dan peradangan lokal pada otot atau sendi sesuai indikasi produk.',
    dosage: 'Oleskan pada area yang membutuhkan sesuai petunjuk dokter atau etiket. Cuci tangan setelah pemakaian, kecuali area yang diobati adalah tangan.',
    storage: 'Simpan pada suhu ruang, tertutup rapat, dan terlindung dari panas.',
  },
  {
    id: 'chloramphenicol-0-5',
    name: 'Chloramphenicol 0,5%',
    category: 'ethical',
    type: 'Obat keras',
    description: 'Chloramphenicol 0,5% merupakan sediaan tetes mata steril yang mengandung antibiotik kloramfenikol.',
    composition: 'Kloramfenikol 0,5% dalam larutan tetes mata steril.',
    indication: 'Antibiotik untuk infeksi mata akibat bakteri yang peka, sesuai diagnosis dan resep dokter.',
    dosage: 'Gunakan pada mata sesuai dosis dan lama terapi yang ditetapkan dokter. Hindari menyentuh ujung penetes pada mata atau permukaan lain.',
    storage: 'Simpan sesuai petunjuk label. Jaga ujung penetes tetap steril dan perhatikan batas penggunaan setelah kemasan dibuka.',
  },
  {
    id: 'cefadroxil-500-mg',
    name: 'Cefadroxil 500 mg',
    category: 'ethical',
    type: 'Obat keras',
    description: 'Cefadroxil 500 mg merupakan sediaan kapsul antibiotik yang digunakan berdasarkan resep dokter.',
    composition: 'Sefadroksil 500 mg per kapsul.',
    indication: 'Antibiotik untuk mengobati infeksi bakteri yang peka terhadap sefadroksil sesuai diagnosis dokter.',
    dosage: 'Digunakan berdasarkan resep dokter dan dihabiskan sesuai lama terapi yang ditentukan.',
    storage: 'Simpan pada suhu ruang, terlindung dari kelembapan dan cahaya langsung.',
  },
  {
    id: 'riv-d3-1000-iu',
    name: 'Riv D3 1000 IU',
    category: 'supplements',
    type: 'Suplemen vitamin',
    description: 'Riv D3 1000 IU merupakan suplemen vitamin D3 dalam bentuk kapsul lunak.',
    composition: 'Vitamin D3 (kolekalsiferol) 1000 IU per kapsul lunak.',
    indication: 'Membantu memenuhi kebutuhan vitamin D dan mendukung pemeliharaan kesehatan tulang.',
    dosage: 'Konsumsi sesuai petunjuk pada label atau anjuran tenaga kesehatan.',
    storage: 'Simpan pada suhu ruang, terlindung dari cahaya dan panas berlebih.',
  },
  {
    id: 'rivabion',
    name: 'Rivabion',
    category: 'supplements',
    type: 'Suplemen vitamin',
    description: 'Rivabion merupakan suplemen vitamin B kompleks dalam bentuk tablet.',
    composition: 'Kombinasi vitamin B kompleks, misalnya vitamin B1, B2, B6, dan B12 sesuai formula.',
    indication: 'Membantu memenuhi kebutuhan vitamin B kompleks dan mendukung metabolisme energi.',
    dosage: 'Konsumsi sesuai petunjuk pada label.',
    storage: 'Simpan pada suhu ruang, kering, dan terlindung dari cahaya.',
  },
  {
    id: 'rivabion-vitamin-b-complex',
    name: 'Rivabion Vitamin B Complex',
    category: 'supplements',
    type: 'Suplemen vitamin',
    description:
      'Rivabion Vitamin B Complex adalah suplemen kesehatan dengan kombinasi Vitamin B1, B2, B6, dan B12 untuk membantu memenuhi kebutuhan vitamin B serta mendukung metabolisme energi tubuh.',
    composition:
      'Kombinasi Vitamin B1, B2, B6, dan B12 sesuai formula yang tertera pada kemasan.',
    indication:
      'Membantu memenuhi kebutuhan Vitamin B kompleks dan mendukung metabolisme energi. Kombinasi Vitamin B1, B6, dan B12 juga berperan penting dalam menjaga kesehatan sistem saraf serta membantu mengurangi rasa lelah atau kesemutan.',
    dosage: 'Konsumsi sesuai petunjuk pada kemasan atau anjuran tenaga kesehatan.',
    storage: 'Simpan pada suhu ruang, di tempat kering, dan terlindung dari cahaya langsung.',
  },
  {
    id: 'rivamult',
    name: 'Rivamult',
    category: 'supplements',
    type: 'Suplemen vitamin',
    description: 'Rivamult merupakan suplemen multivitamin dan mineral dalam bentuk tablet effervescent.',
    composition: 'Kombinasi multivitamin dan mineral sesuai formula produk.',
    indication: 'Membantu memenuhi kebutuhan vitamin dan mineral harian.',
    dosage: 'Larutkan satu tablet dalam segelas air hingga larut, kemudian minum sesuai petunjuk label.',
    storage: 'Simpan dalam tube tertutup rapat di tempat kering.',
  },
  {
    id: 'rivatoc-e',
    name: 'Rivatoc E',
    category: 'supplements',
    type: 'Suplemen vitamin',
    description: 'Rivatoc E merupakan suplemen vitamin E dalam bentuk kapsul lunak.',
    composition: 'Vitamin E (alfa-tokoferol) dalam kapsul lunak dengan dosis sesuai formula.',
    indication: 'Membantu memenuhi kebutuhan vitamin E dan mendukung fungsi antioksidan tubuh.',
    dosage: 'Konsumsi sesuai petunjuk pada label atau anjuran tenaga kesehatan.',
    storage: 'Simpan pada suhu ruang, terlindung dari cahaya dan panas berlebih.',
  },
  {
    id: 'rivaskin-moisturizing-lotion',
    name: 'Rivaskin Moisturizing Lotion',
    category: 'skincare',
    type: 'Perawatan kulit/kosmetik',
    description: 'Rivaskin Moisturizing Lotion merupakan losion perawatan kulit yang diformulasikan untuk membantu menjaga kelembapan kulit.',
    composition: 'Gliserin, emolien, bahan pelembap, pengental, pengawet, dan bahan tambahan kosmetik yang sesuai.',
    indication: 'Losion pelembap untuk membantu menjaga kelembapan dan kelembutan kulit.',
    dosage: 'Oleskan secukupnya pada kulit yang bersih dan kering. Gunakan sesuai kebutuhan.',
    storage: 'Simpan pada suhu ruang, tertutup rapat, dan hindari paparan sinar matahari langsung.',
  },
  {
    id: 'rivasun-sunscreen-spf-30',
    name: 'Rivasun Sunscreen SPF 30',
    category: 'skincare',
    type: 'Perawatan kulit/kosmetik',
    description: 'Rivasun Sunscreen SPF 30 merupakan produk tabir surya untuk membantu melindungi kulit dari paparan sinar ultraviolet.',
    composition: 'Kombinasi filter UV, bahan pelembap, emolien, dan bahan pembentuk formula tabir surya sesuai formula yang telah dievaluasi.',
    indication: 'Tabir surya untuk membantu melindungi kulit dari paparan sinar ultraviolet.',
    dosage: 'Oleskan merata pada area kulit yang terpapar sebelum beraktivitas di luar ruangan. Aplikasikan ulang secara berkala, terutama setelah berkeringat, berenang, atau mengeringkan kulit.',
    storage: 'Simpan pada suhu ruang, tertutup rapat, dan terlindung dari panas berlebih.',
  },
  {
    id: 'rivaclean-facial-wash',
    name: 'Rivaclean Facial Wash',
    category: 'skincare',
    type: 'Perawatan kulit/kosmetik',
    description: 'Rivaclean Facial Wash merupakan pembersih wajah berbentuk gel yang diformulasikan untuk membersihkan kotoran, minyak berlebih, dan sisa kosmetik tanpa menghilangkan kelembapan alami kulit secara berlebihan.',
    composition: 'Cocamidopropyl betaine 5%, gliserin 3%, niasinamida 1%, panthenol 0,5%, dan bahan tambahan kosmetik lainnya.',
    indication: 'Rivaclean Facial Wash merupakan pembersih wajah berbentuk gel yang diformulasikan untuk membersihkan kotoran, minyak berlebih, dan sisa kosmetik tanpa menghilangkan kelembapan alami kulit secara berlebihan.',
    dosage: 'Tuangkan secukupnya pada telapak tangan, busakan dengan sedikit air, kemudian pijat lembut pada wajah dan bilas hingga bersih. Gunakan dua kali sehari atau sesuai kebutuhan kulit.',
    storage: 'Simpan pada suhu ruang, di tempat sejuk dan kering, serta dalam kemasan tertutup rapat.',
  },
  {
    id: 'rivahand-cream',
    name: 'Rivahand Cream',
    category: 'skincare',
    type: 'Perawatan kulit/kosmetik',
    description: 'Rivahand Cream merupakan krim perawatan tangan yang diformulasikan untuk membantu menjaga kelembapan kulit.',
    composition: 'Gliserin, emolien, bahan pelembap, pengental, pengawet, dan bahan tambahan kosmetik yang sesuai.',
    indication: 'Krim tangan untuk membantu menjaga kelembapan kulit tangan dan mengurangi rasa kering.',
    dosage: 'Oleskan secukupnya pada tangan dan ratakan hingga meresap. Gunakan kembali sesuai kebutuhan.',
    storage: 'Simpan pada suhu ruang, tertutup rapat, dan terlindung dari panas berlebih.',
  },
]

export const products: Product[] = rawProducts.map((product) => ({
  ...product,
  photo: productPhotoUrl(product.id, product.category),
}))

export const categoryById = (id: string) => categories.find((category) => category.id === id)
