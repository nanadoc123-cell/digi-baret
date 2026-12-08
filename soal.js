// Bank Soal Resmi DIGI-BARET (60 Soal Konteks Pendakian Gunung)
// Pos 1: 10 Soal Mudah | Pos 2: 8 Soal Sedang | Pos 3: 6 Soal Sulit | Pos 4: 6 Soal Acak (2 Mudah, 2 Sedang, 2 Sulit)

export const BANK_SOAL = {
  "1": [
    {
      "id": 1,
      "tanya": "[Barisan Aritmatika] Basecamp (Pos 1) sebuah gunung berada pada ketinggian 1.200 mdpl. Setiap naik ke pos berikutnya, ketinggian bertambah secara tetap sebesar 250 m. Ketinggian Pos 6 pada jalur pendakian tersebut adalah ….",
      "opsi": [
        "2.200 mdpl",
        "2.450 mdpl",
        "2.700 mdpl",
        "2.950 mdpl"
      ],
      "benar": 1,
      "bahas": "Diketahui a = 1.200, b = 250, dan n = 6. U₆ = a + (6 - 1)b = 1.200 + 5(250) = 1.200 + 1.250 = 2.450 mdpl."
    },
    {
      "id": 2,
      "tanya": "[Barisan Aritmatika] Suhu udara di Pos 1 tercatat 22°C. Setiap naik ke pos berikutnya, suhu udara turun secara tetap sebesar 2°C. Suhu udara di Pos 7 adalah ….",
      "opsi": [
        "8°C",
        "10°C",
        "12°C",
        "14°C"
      ],
      "benar": 1,
      "bahas": "Diketahui a = 22, b = -2, dan n = 7. U₇ = 22 + (7 - 1)(-2) = 22 + 6(-2) = 22 - 12 = 10°C."
    },
    {
      "id": 3,
      "tanya": "[Barisan Aritmatika] Jalur pendakian menuju kawah dibagi menjadi beberapa segmen tangga batu. Segmen ke-1 memiliki 35 anak tangga, dan setiap segmen berikutnya selalu bertambah 10 anak tangga. Banyak anak tangga pada segmen ke-8 adalah ….",
      "opsi": [
        "85",
        "95",
        "105",
        "115"
      ],
      "benar": 2,
      "bahas": "Diketahui a = 35, b = 10, dan n = 8. U₈ = 35 + (8 - 1)(10) = 35 + 70 = 105 anak tangga."
    },
    {
      "id": 4,
      "tanya": "[Barisan Aritmatika] Seorang pendaki menempuh segmen jalur ke-1 selama 25 menit. Karena medan semakin terjal, waktu tempuh pada setiap segmen berikutnya bertambah tetap 15 menit. Waktu yang diperlukan untuk menempuh segmen ke-5 adalah ….",
      "opsi": [
        "85 menit",
        "90 menit",
        "95 menit",
        "100 menit"
      ],
      "benar": 0,
      "bahas": "Diketahui a = 25, b = 15, dan n = 5. U₅ = 25 + (5 - 1)(15) = 25 + 60 = 85 menit."
    },
    {
      "id": 5,
      "tanya": "[Barisan Aritmatika] Pada kilometer ke-1 jalur pendakian terdapat 18 pohon cemara besar, kilometer ke-2 terdapat 24 pohon, dan kilometer ke-3 terdapat 30 pohon. Jika pola pertambahannya tetap, banyak pohon cemara pada kilometer ke-10 adalah ….",
      "opsi": [
        "66 pohon",
        "68 pohon",
        "70 pohon",
        "72 pohon"
      ],
      "benar": 3,
      "bahas": "Diketahui a = 18, b = 24 - 18 = 6, dan n = 10. U₁₀ = 18 + (10 - 1)(6) = 18 + 54 = 72 pohon."
    },
    {
      "id": 6,
      "tanya": "[Deret Aritmatika] Dalam ekspedisi gunung selama 6 hari, jarak tempuh pendaki pada hari ke-1 adalah 3 km, hari ke-2 adalah 4 km, hari ke-3 adalah 5 km, dan selalu bertambah tetap 1 km tiap hari. Total jarak yang ditempuh selama 6 hari adalah ….",
      "opsi": [
        "30 km",
        "33 km",
        "36 km",
        "39 km"
      ],
      "benar": 1,
      "bahas": "Diketahui a = 3, b = 1, dan n = 6. S₆ = (6/2) × (2(3) + (6 - 1)(1)) = 3 × (6 + 5) = 3 × 11 = 33 km."
    },
    {
      "id": 7,
      "tanya": "[Deret Aritmatika] Area perkemahan lereng gunung terdiri atas 5 teras bertingkat. Teras ke-1 memuat 4 tenda, teras ke-2 memuat 6 tenda, teras ke-3 memuat 8 tenda, dan seterusnya dengan selisih tetap. Kapasitas total seluruh area perkemahan adalah ….",
      "opsi": [
        "35 tenda",
        "38 tenda",
        "40 tenda",
        "44 tenda"
      ],
      "benar": 2,
      "bahas": "Diketahui a = 4, b = 2, dan n = 5. S₅ = (5/2) × (2(4) + (5 - 1)(2)) = (5/2) × (8 + 8) = (5/2) × 16 = 40 tenda."
    },
    {
      "id": 8,
      "tanya": "[Deret Aritmatika] Satu rombongan pendaki mengonsumsi 10 liter air pada hari ke-1, 12 liter pada hari ke-2, 14 liter pada hari ke-3, dan terus bertambah tetap setiap hari. Total air yang dikonsumsi selama 7 hari adalah ….",
      "opsi": [
        "112 liter",
        "116 liter",
        "120 liter",
        "124 liter"
      ],
      "benar": 0,
      "bahas": "Diketahui a = 10, b = 2, dan n = 7. S₇ = (7/2) × (2(10) + (7 - 1)(2)) = (7/2) × (20 + 12) = (7/2) × 32 = 112 liter."
    },
    {
      "id": 9,
      "tanya": "[Deret Aritmatika] Relawan memasang patok penunjuk arah jalur pendakian selama 8 hari dengan penambahan tetap tiap hari. Pada hari ke-1 terpasang 15 patok dan pada hari ke-8 terpasang 50 patok. Total patok yang dipasang selama 8 hari adalah ….",
      "opsi": [
        "220 patok",
        "240 patok",
        "250 patok",
        "260 patok"
      ],
      "benar": 3,
      "bahas": "Diketahui a = 15, U₈ = 50, dan n = 8. S₈ = (8/2) × (a + U₈) = 4 × (15 + 50) = 4 × 65 = 260 patok."
    },
    {
      "id": 10,
      "tanya": "[Deret Aritmatika] Dalam aksi bersih gunung di 6 pos, sampah yang terkumpul di Pos 1 sebanyak 12 kg dan selalu berkurang tetap 2 kg pada setiap pos berikutnya. Total sampah yang terkumpul dari seluruh 6 pos adalah ….",
      "opsi": [
        "38 kg",
        "42 kg",
        "46 kg",
        "50 kg"
      ],
      "benar": 1,
      "bahas": "Diketahui a = 12, b = -2, dan n = 6. S₆ = (6/2) × (2(12) + (6 - 1)(-2)) = 3 × (24 - 10) = 3 × 14 = 42 kg."
    },
    {
      "id": 11,
      "tanya": "[Barisan Geometri] Pada pekan ke-1 pembukaan jalur pendakian baru tercatat 10 pendaki. Setiap pekan berikutnya, jumlah pendaki meningkat menjadi 2 kali lipat dari pekan sebelumnya. Jumlah pendaki pada pekan ke-5 adalah ….",
      "opsi": [
        "80 orang",
        "120 orang",
        "160 orang",
        "320 orang"
      ],
      "benar": 2,
      "bahas": "Diketahui a = 10, r = 2, dan n = 5. U₅ = a · r⁴ = 10 · 2⁴ = 10 · 16 = 160 orang."
    },
    {
      "id": 12,
      "tanya": "[Barisan Geometri] Kekuatan sinyal radio komunikasi (HT) di Pos 1 adalah 64 satuan. Setiap naik ke pos berikutnya, kekuatan sinyal melemah menjadi 1/2 kali kekuatan sinyal di pos sebelumnya. Kekuatan sinyal di Pos 5 adalah ….",
      "opsi": [
        "4 satuan",
        "8 satuan",
        "12 satuan",
        "16 satuan"
      ],
      "benar": 0,
      "bahas": "Diketahui a = 64, r = 1/2, dan n = 5. U₅ = 64 · (1/2)⁴ = 64 · (1/16) = 4 satuan."
    },
    {
      "id": 13,
      "tanya": "[Barisan Geometri] Luas pertumbuhan lumut pada batu di jalur hutan lembap pada minggu ke-1 adalah 3 cm². Setiap minggu berikutnya luas lumut menjadi 3 kali lipat dari minggu sebelumnya. Luas lumut pada minggu ke-4 adalah ….",
      "opsi": [
        "27 cm²",
        "54 cm²",
        "81 cm²",
        "243 cm²"
      ],
      "benar": 2,
      "bahas": "Diketahui a = 3, r = 3, dan n = 4. U₄ = 3 · 3³ = 3 · 27 = 81 cm²."
    },
    {
      "id": 14,
      "tanya": "[Barisan Geometri] Untuk latihan panjat tebing, tali karmantel disiapkan dalam beberapa potongan dengan rasio panjang tetap. Potongan ke-1 sepanjang 2 m, potongan ke-2 sepanjang 4 m, dan potongan ke-3 sepanjang 8 m. Panjang potongan ke-6 adalah ….",
      "opsi": [
        "32 m",
        "48 m",
        "56 m",
        "64 m"
      ],
      "benar": 3,
      "bahas": "Diketahui a = 2, r = 4/2 = 2, dan n = 6. U₆ = 2 · 2⁵ = 2 · 32 = 64 m."
    },
    {
      "id": 15,
      "tanya": "[Barisan Geometri] Kecerahan lampu headlamp seorang pendaki pada jam ke-1 adalah 1.000 lumen. Karena baterai melemah, setiap jam berikutnya kecerahannya menjadi 1/2 dari jam sebelumnya. Kecerahan headlamp pada jam ke-4 adalah ….",
      "opsi": [
        "62,5 lumen",
        "125 lumen",
        "250 lumen",
        "500 lumen"
      ],
      "benar": 1,
      "bahas": "Diketahui a = 1.000, r = 1/2, dan n = 4. U₄ = 1.000 · (1/2)³ = 1.000 · (1/8) = 125 lumen."
    },
    {
      "id": 16,
      "tanya": "[Deret Geometri] Sebuah jalur pendakian dikunjungi 5 orang pada bulan ke-1, 10 orang pada bulan ke-2, 20 orang pada bulan ke-3, dan seterusnya mengikuti pola deret geometri. Total pendaki selama 5 bulan pertama adalah ….",
      "opsi": [
        "150 orang",
        "155 orang",
        "160 orang",
        "315 orang"
      ],
      "benar": 1,
      "bahas": "Diketahui a = 5, r = 2 (r > 1), dan n = 5. S₅ = 5(2⁵ - 1) / (2 - 1) = 5(32 - 1) / 1 = 5 × 31 = 155 orang."
    },
    {
      "id": 17,
      "tanya": "[Deret Geometri] Seorang pendaki menempuh jarak 16 km pada hari ke-1. Karena kelelahan, pada setiap hari berikutnya ia hanya mampu menempuh 1/2 dari jarak hari sebelumnya. Total jarak yang ditempuh selama 4 hari adalah ….",
      "opsi": [
        "28 km",
        "29 km",
        "30 km",
        "31 km"
      ],
      "benar": 2,
      "bahas": "Diketahui a = 16, r = 1/2 (r < 1), dan n = 4. S₄ = 16(1 - (1/2)⁴) / (1 - 1/2) = 16(15/16) / (1/2) = 15 × 2 = 30 km."
    },
    {
      "id": 18,
      "tanya": "[Deret Geometri] Komunitas pecinta alam menanam 4 bibit pohon pinus di lereng gunung pada bulan ke-1, 12 bibit pada bulan ke-2, 36 bibit pada bulan ke-3, dan seterusnya. Total bibit pohon yang ditanam selama 4 bulan pertama adalah ….",
      "opsi": [
        "160 bibit",
        "164 bibit",
        "240 bibit",
        "320 bibit"
      ],
      "benar": 0,
      "bahas": "Diketahui a = 4, r = 3, dan n = 4. S₄ = 4(3⁴ - 1) / (3 - 1) = 4(81 - 1) / 2 = 2 × 80 = 160 bibit."
    },
    {
      "id": 19,
      "tanya": "[Deret Geometri] Tim SAR membawa 5 gulung tali webbing yang panjangnya membentuk deret geometri: gulung ke-1 sepanjang 3 m, gulung ke-2 sepanjang 6 m, gulung ke-3 sepanjang 12 m, dan seterusnya. Total panjang seluruh tali yang dibawa adalah ….",
      "opsi": [
        "87 m",
        "90 m",
        "93 m",
        "96 m"
      ],
      "benar": 2,
      "bahas": "Diketahui a = 3, r = 2, dan n = 5. S₅ = 3(2⁵ - 1) / (2 - 1) = 3(32 - 1) = 3 × 31 = 93 m."
    },
    {
      "id": 20,
      "tanya": "[Deret Geometri] Sebuah penampungan mata air gunung menampung 81 liter air pada jam ke-1. Karena debit mengecil, setiap jam berikutnya volume air yang masuk menjadi 1/3 dari jam sebelumnya. Total air yang tertampung selama 4 jam adalah ….",
      "opsi": [
        "108 liter",
        "117 liter",
        "119 liter",
        "120 liter"
      ],
      "benar": 3,
      "bahas": "Diketahui a = 81, r = 1/3, dan n = 4. S₄ = 81(1 - (1/3)⁴) / (1 - 1/3) = 81(80/81) / (2/3) = 80 × (3/2) = 120 liter."
    }
  ],
  "2": [
    {
      "id": 21,
      "tanya": "[Barisan Aritmatika] Pada sebuah jalur pendakian dengan kenaikan elevasi tetap antarpos, ketinggian Pos 3 adalah 1.650 mdpl dan Pos 7 adalah 2.450 mdpl. Ketinggian Pos 10 adalah ….",
      "opsi": [
        "2.850 mdpl",
        "3.050 mdpl",
        "3.150 mdpl",
        "3.250 mdpl"
      ],
      "benar": 1,
      "bahas": "U₇ - U₃ = 4b ⇒ 2.450 - 1.650 = 4b ⇒ 800 = 4b ⇒ b = 200. a = U₃ - 2b = 1.650 - 400 = 1.250. U₁₀ = 1.250 + 9(200) = 1.250 + 1.800 = 3.050 mdpl."
    },
    {
      "id": 22,
      "tanya": "[Barisan Aritmatika] Suhu udara di Pos 1 adalah 24°C dan selalu turun tetap sebesar 1,5°C setiap naik ke pos berikutnya. Di pos ke berapakah suhu udara mencapai 12°C?",
      "opsi": [
        "Pos 7",
        "Pos 8",
        "Pos 9",
        "Pos 10"
      ],
      "benar": 2,
      "bahas": "Diketahui a = 24, b = -1,5, dan Uₙ = 12. 24 + (n - 1)(-1,5) = 12 ⇒ (n - 1)(-1,5) = -12 ⇒ n - 1 = 8 ⇒ n = 9 (Pos 9)."
    },
    {
      "id": 23,
      "tanya": "[Barisan Aritmatika] Kenaikan ketinggian antarpos di Gunung Argopuro dimodelkan tetap. Jika Pos 4 berada pada ketinggian 1.900 mdpl dan Pos 6 berada pada 2.340 mdpl, ketinggian Pos 1 (Basecamp) adalah ….",
      "opsi": [
        "1.240 mdpl",
        "1.320 mdpl",
        "1.460 mdpl",
        "1.680 mdpl"
      ],
      "benar": 0,
      "bahas": "U₆ - U₄ = 2b ⇒ 2.340 - 1.900 = 2b ⇒ 440 = 2b ⇒ b = 220. a = U₄ - 3b = 1.900 - 3(220) = 1.900 - 660 = 1.240 mdpl."
    },
    {
      "id": 24,
      "tanya": "[Barisan Aritmatika] Untuk persiapan mendaki, Raka rutin berlatih jalan menanjak. Pada hari ke-1 ia menempuh 2,5 km dan selalu menambah jarak 0,5 km setiap hari berikutnya. Pada hari ke berapakah jarak latihannya tepat mencapai 8 km?",
      "opsi": [
        "Hari ke-10",
        "Hari ke-11",
        "Hari ke-12",
        "Hari ke-13"
      ],
      "benar": 2,
      "bahas": "Diketahui a = 2,5, b = 0,5, dan Uₙ = 8. 2,5 + (n - 1)(0,5) = 8 ⇒ (n - 1)(0,5) = 5,5 ⇒ n - 1 = 11 ⇒ n = 12 (Hari ke-12)."
    },
    {
      "id": 25,
      "tanya": "[Barisan Aritmatika] Berat ransel (carrier) seorang pendaki pada hari ke-1 adalah 18 kg. Setiap hari beratnya berkurang tetap karena logistik dikonsumsi. Jika pada hari ke-5 berat ransel menjadi 12 kg, berat ransel pada hari ke-8 adalah ….",
      "opsi": [
        "6,0 kg",
        "6,5 kg",
        "7,0 kg",
        "7,5 kg"
      ],
      "benar": 3,
      "bahas": "U₅ = a + 4b ⇒ 12 = 18 + 4b ⇒ 4b = -6 ⇒ b = -1,5. U₈ = 18 + 7(-1,5) = 18 - 10,5 = 7,5 kg."
    },
    {
      "id": 26,
      "tanya": "[Deret Aritmatika] Tim ekspedisi menempuh jarak pendakian yang bertambah tetap setiap hari. Pada hari ke-2 mereka menempuh 5 km dan pada hari ke-5 menempuh 11 km. Total jarak tempuh selama 8 hari pertama adalah ….",
      "opsi": [
        "76 km",
        "80 km",
        "84 km",
        "88 km"
      ],
      "benar": 1,
      "bahas": "U₅ - U₂ = 3b ⇒ 11 - 5 = 3b ⇒ b = 2, sehingga a = 5 - 2 = 3. S₈ = (8/2) × (2(3) + 7(2)) = 4 × (6 + 14) = 4 × 20 = 80 km."
    },
    {
      "id": 27,
      "tanya": "[Deret Aritmatika] Total panjang rute lintas pegunungan adalah 77 km. Pada hari ke-1 pendaki menempuh 5 km, dan setiap hari berikutnya jarak tempuh bertambah tetap 2 km. Lama waktu yang diperlukan untuk menyelesaikan seluruh rute adalah ….",
      "opsi": [
        "6 hari",
        "7 hari",
        "8 hari",
        "9 hari"
      ],
      "benar": 1,
      "bahas": "Diketahui a = 5, b = 2, dan Sₙ = 77. (n/2)(2(5) + (n - 1)(2)) = 77 ⇒ n(5 + n - 1) = 77 ⇒ n² + 4n - 77 = 0. (n + 11)(n - 7) = 0 ⇒ n = 7 hari (karena n > 0)."
    },
    {
      "id": 28,
      "tanya": "[Deret Aritmatika] Tarif jasa porter naik secara tetap pada setiap segmen jalur yang makin terjal. Tarif segmen ke-1 adalah Rp50.000. Jika total tarif untuk 6 segmen adalah Rp450.000, besar kenaikan tarif pada setiap segmen adalah ….",
      "opsi": [
        "Rp10.000",
        "Rp15.000",
        "Rp20.000",
        "Rp25.000"
      ],
      "benar": 0,
      "bahas": "Diketahui a = 50.000, n = 6, dan S₆ = 450.000. (6/2)(2(50.000) + 5b) = 450.000 ⇒ 3(100.000 + 5b) = 450.000. 100.000 + 5b = 150.000 ⇒ 5b = 50.000 ⇒ b = Rp10.000."
    },
    {
      "id": 29,
      "tanya": "[Deret Aritmatika] Pendaftaran izin mendaki dibuka selama 10 hari dengan penambahan jumlah pendaftar tetap setiap hari. Pada hari ke-3 mendaftar 24 orang dan pada hari ke-7 mendaftar 40 orang. Total pendaftar selama 10 hari adalah ….",
      "opsi": [
        "320 orang",
        "330 orang",
        "340 orang",
        "350 orang"
      ],
      "benar": 2,
      "bahas": "U₇ - U₃ = 4b ⇒ 40 - 24 = 4b ⇒ b = 4, sehingga a = 24 - 2(4) = 16. S₁₀ = (10/2) × (2(16) + 9(4)) = 5 × (32 + 36) = 5 × 68 = 340 orang."
    },
    {
      "id": 30,
      "tanya": "[Deret Aritmatika] Jalur tangga menuju puncak kawah terdiri atas 9 segmen dengan selisih jumlah anak tangga tetap. Jika segmen ke-1 memiliki 20 anak tangga dan total seluruh anak tangga adalah 360 buah, banyak anak tangga pada segmen ke-9 adalah ….",
      "opsi": [
        "45",
        "50",
        "55",
        "60"
      ],
      "benar": 3,
      "bahas": "Diketahui n = 9, a = 20, dan S₉ = 360. S₉ = (9/2)(a + U₉) ⇒ 360 = (9/2)(20 + U₉) ⇒ 80 = 20 + U₉ ⇒ U₉ = 60 anak tangga."
    },
    {
      "id": 31,
      "tanya": "[Barisan Geometri] Jumlah pengunjung pendakian sebuah taman nasional setiap tahun membentuk barisan geometri dengan rasio positif. Pada tahun ke-2 tercatat 600 pendaki dan tahun ke-4 tercatat 2.400 pendaki. Jumlah pendaki pada tahun ke-6 adalah ….",
      "opsi": [
        "4.800 orang",
        "7.200 orang",
        "9.600 orang",
        "19.200 orang"
      ],
      "benar": 2,
      "bahas": "U₄ / U₂ = r² = 2.400 / 600 = 4 ⇒ r = 2. U₆ = U₄ · r² = 2.400 · 4 = 9.600 orang."
    },
    {
      "id": 32,
      "tanya": "[Barisan Geometri] Konsentrasi partikel debu vulkanik pada pos-pos pemantauan membentuk barisan geometri. Di Pos 2 terukur 240 ppm dan di Pos 5 terukur 30 ppm. Konsentrasi debu vulkanik di Pos 1 adalah ….",
      "opsi": [
        "480 ppm",
        "360 ppm",
        "320 ppm",
        "270 ppm"
      ],
      "benar": 0,
      "bahas": "U₅ / U₂ = r³ = 30 / 240 = 1/8 ⇒ r = 1/2. U₂ = a · r ⇒ 240 = a · (1/2) ⇒ a = 480 ppm."
    },
    {
      "id": 33,
      "tanya": "[Barisan Geometri] Kekuatan sinyal radio darurat di Pos 1 sebesar 320 mW dan selalu berkurang menjadi 1/2 kali pada setiap pos berikutnya. Di pos ke berapakah kekuatan sinyal tinggal 10 mW?",
      "opsi": [
        "Pos 5",
        "Pos 6",
        "Pos 7",
        "Pos 8"
      ],
      "benar": 1,
      "bahas": "Diketahui a = 320, r = 1/2, dan Uₙ = 10. 320 · (1/2)ⁿ⁻¹ = 10 ⇒ (1/2)ⁿ⁻¹ = 1/32 = (1/2)⁵ ⇒ n - 1 = 5 ⇒ n = 6 (Pos 6)."
    },
    {
      "id": 34,
      "tanya": "[Barisan Geometri] Lima utas tali pengaman pendakian diurutkan dari yang terpendek hingga terpanjang membentuk barisan geometri. Jika tali ke-2 panjangnya 6 m dan tali ke-5 panjangnya 162 m, panjang tali ke-3 adalah ….",
      "opsi": [
        "12 m",
        "18 m",
        "24 m",
        "54 m"
      ],
      "benar": 1,
      "bahas": "U₅ / U₂ = r³ = 162 / 6 = 27 ⇒ r = 3. U₃ = U₂ · r = 6 · 3 = 18 m."
    },
    {
      "id": 35,
      "tanya": "[Barisan Geometri] Jumlah tunas pinus baru yang tumbuh alami di lereng gunung membentuk barisan geometri tiap tahun. Pada tahun ke-1 muncul 5 tunas dan pada tahun ke-5 muncul 405 tunas. Rasio pertumbuhan tunas pinus tiap tahun adalah ….",
      "opsi": [
        "2",
        "3",
        "4",
        "5"
      ],
      "benar": 1,
      "bahas": "U₅ = a · r⁴ ⇒ 405 = 5 · r⁴ ⇒ r⁴ = 81 ⇒ r = 3."
    },
    {
      "id": 36,
      "tanya": "[Deret Geometri] Seutas tali karmantel dipotong menjadi 5 bagian yang panjangnya membentuk barisan geometri. Jika potongan terpendek 4 m dan potongan terpanjang 64 m, panjang tali mula-mula adalah ….",
      "opsi": [
        "120 m",
        "124 m",
        "128 m",
        "132 m"
      ],
      "benar": 1,
      "bahas": "a = 4, U₅ = 4r⁴ = 64 ⇒ r⁴ = 16 ⇒ r = 2. S₅ = 4(2⁵ - 1) / (2 - 1) = 4 × 31 = 124 m."
    },
    {
      "id": 37,
      "tanya": "[Deret Geometri] Jarak pendakian harian seorang penjelajah membentuk deret geometri dengan rasio positif. Pada hari ke-2 ia menempuh 4 km dan pada hari ke-4 menempuh 16 km. Total jarak yang ditempuh selama 5 hari pertama adalah ….",
      "opsi": [
        "30 km",
        "48 km",
        "62 km",
        "64 km"
      ],
      "benar": 2,
      "bahas": "r² = 16 / 4 = 4 ⇒ r = 2, sehingga a = 4 / 2 = 2. S₅ = 2(2⁵ - 1) / (2 - 1) = 2 × 31 = 62 km."
    },
    {
      "id": 38,
      "tanya": "[Deret Geometri] Untuk menghangatkan pos jaga, petugas mengumpulkan ranting kering mengikuti pola deret geometri: hari ke-1 sebanyak 3 ikat dan tiap hari berikutnya menjadi 2 kali lipat. Total ranting yang terkumpul mencapai 93 ikat setelah ….",
      "opsi": [
        "5 hari",
        "6 hari",
        "7 hari",
        "8 hari"
      ],
      "benar": 0,
      "bahas": "Diketahui a = 3, r = 2, dan Sₙ = 93. 3(2ⁿ - 1) / (2 - 1) = 93 ⇒ 2ⁿ - 1 = 31 ⇒ 2ⁿ = 32 = 2⁵ ⇒ n = 5 hari."
    },
    {
      "id": 39,
      "tanya": "[Deret Geometri] Saat menuruni gunung, seorang pelari trail mengalami penurunan ketinggian sebesar 640 m pada jam ke-1. Karena jalur makin landai, pada setiap jam berikutnya penurunan ketinggian menjadi 1/2 dari jam sebelumnya. Total penurunan ketinggian selama 5 jam adalah ….",
      "opsi": [
        "1.200 m",
        "1.220 m",
        "1.240 m",
        "1.260 m"
      ],
      "benar": 2,
      "bahas": "Diketahui a = 640, r = 1/2, dan n = 5. S₅ = 640(1 - (1/2)⁵) / (1 - 1/2) = 1.280 × (31/32) = 40 × 31 = 1.240 m."
    },
    {
      "id": 40,
      "tanya": "[Deret Geometri] Dalam program reboisasi lereng gunung selama 4 tahun, jumlah pohon yang ditanam setiap tahun selalu menjadi 3 kali lipat dari tahun sebelumnya. Jika total pohon yang ditanam selama 4 tahun adalah 800 pohon, banyak pohon yang ditanam pada tahun ke-1 adalah ….",
      "opsi": [
        "10 pohon",
        "15 pohon",
        "18 pohon",
        "20 pohon"
      ],
      "benar": 3,
      "bahas": "Diketahui r = 3, n = 4, dan S₄ = 800. a(3⁴ - 1) / (3 - 1) = 800 ⇒ a(80) / 2 = 800 ⇒ 40a = 800 ⇒ a = 20 pohon."
    }
  ],
  "3": [
    {
      "id": 41,
      "tanya": "[Barisan Aritmatika] Pada akhir jam ke-1, Pendaki A berada di ketinggian 1.100 mdpl dan selalu naik tetap 180 m setiap jam berikutnya. Pada akhir jam ke-1 yang sama, Pendaki B berada di jalur lain pada ketinggian 1.700 mdpl dan naik tetap 120 m setiap jam berikutnya. Pada akhir jam ke berapa dan pada ketinggian berapa keduanya berada di elevasi yang sama?",
      "opsi": [
        "Jam ke-10 pada 2.720 mdpl",
        "Jam ke-11 pada 2.900 mdpl",
        "Jam ke-11 pada 2.780 mdpl",
        "Jam ke-12 pada 3.080 mdpl"
      ],
      "benar": 1,
      "bahas": "Uₙ,A = 1.100 + 180(n - 1) dan Uₙ,B = 1.700 + 120(n - 1). 1.100 + 180(n - 1) = 1.700 + 120(n - 1) ⇒ 60(n - 1) = 600 ⇒ n - 1 = 10 ⇒ n = 11. Ketinggian saat n = 11: 1.100 + 180(10) = 2.900 mdpl."
    },
    {
      "id": 42,
      "tanya": "[Barisan Aritmatika] Di jalur pendakian dengan kenaikan elevasi antarpos tetap, Pos 1 berada di 1.200 mdpl dan Pos 13 (puncak) di 3.000 mdpl. Seorang pendaki mulai naik dari Pos 1 dengan laju 1 pos setiap 30 menit, sementara pendaki lain turun dari Pos 13 pada waktu bersamaan dengan laju 2 pos setiap 30 menit. Di ketinggian berapakah keduanya berpapasan?",
      "opsi": [
        "1.500 mdpl",
        "1.650 mdpl",
        "1.800 mdpl",
        "1.950 mdpl"
      ],
      "benar": 2,
      "bahas": "Selisih elevasi antarpos: U₁₃ = 1.200 + 12b = 3.000 ⇒ 12b = 1.800 ⇒ b = 150 m. Jarak awal keduanya 13 - 1 = 12 pos dan tiap 30 menit berkurang 1 + 2 = 3 pos, sehingga berpapasan setelah 12 / 3 = 4 interval waktu. Posisi berpapasan di Pos 1 + 4(1) = Pos 5: U₅ = 1.200 + 4(150) = 1.800 mdpl."
    },
    {
      "id": 43,
      "tanya": "[Barisan Aritmatika] Pengelola jalur gunung semula memiliki 4 pos utama pada ketinggian 1.000 mdpl, 1.600 mdpl, 2.200 mdpl, dan 2.800 mdpl. Demi keamanan, di antara setiap dua pos berurutan dibangun 2 pos bayangan sehingga seluruh pos membentuk barisan aritmatika baru. Ketinggian pos urutan ke-8 pada jalur baru tersebut adalah ….",
      "opsi": [
        "2.400 mdpl",
        "2.500 mdpl",
        "2.600 mdpl",
        "2.200 mdpl"
      ],
      "benar": 0,
      "bahas": "Beda lama b = 600 dan disisipkan k = 2 pos di antara dua pos berurutan, maka beda baru: b' = b / (k + 1) = 600 / (2 + 1) = 200 m. U₈ = 1.000 + (8 - 1)(200) = 1.000 + 1.400 = 2.400 mdpl."
    },
    {
      "id": 44,
      "tanya": "[Barisan Aritmatika] Suhu udara pada pos-pos pendakian membentuk barisan aritmatika yang semakin dingin. Jumlah suhu di Pos 2 dan Pos 5 adalah 27°C, sedangkan Pos 3 lebih hangat 12°C dibandingkan Pos 7. Di pos ke berapakah suhu udara tepat mencapai titik beku (0°C)?",
      "opsi": [
        "Pos 7",
        "Pos 8",
        "Pos 9",
        "Pos 10"
      ],
      "benar": 1,
      "bahas": "U₃ - U₇ = 12 ⇒ (a + 2b) - (a + 6b) = 12 ⇒ -4b = 12 ⇒ b = -3. U₂ + U₅ = 27 ⇒ 2a + 5b = 27 ⇒ 2a + 5(-3) = 27 ⇒ 2a = 42 ⇒ a = 21. Uₙ = 0 ⇒ 21 + (n - 1)(-3) = 0 ⇒ 3(n - 1) = 21 ⇒ n = 8 (Pos 8)."
    },
    {
      "id": 45,
      "tanya": "[Barisan Aritmatika] Tinggi tiga bukit yang berderet pada suatu punggungan membentuk barisan aritmatika dengan jumlah ketinggian 4.500 m. Jika tinggi bukit terendah sama dengan 2/3 tinggi bukit tertinggi, tinggi bukit tertinggi adalah ….",
      "opsi": [
        "1.600 m",
        "1.700 m",
        "1.750 m",
        "1.800 m"
      ],
      "benar": 3,
      "bahas": "Misalkan tinggi ketiga bukit (a - b), a, dan (a + b). Jumlahnya: 3a = 4.500 ⇒ a = 1.500. 1.500 - b = (2/3)(1.500 + b) ⇒ 4.500 - 3b = 3.000 + 2b ⇒ 5b = 1.500 ⇒ b = 300. Bukit tertinggi = 1.500 + 300 = 1.800 m."
    },
    {
      "id": 46,
      "tanya": "[Deret Aritmatika] Tim A dan Tim B berangkat bersama menuju puncak sejauh 60 km. Tim A menempuh 4 km pada hari ke-1 dan bertambah tetap 2 km tiap hari, sedangkan Tim B berjalan konstan 9 km tiap hari. Pada hari ke berapa total jarak tempuh Tim A tepat menyamai Tim B, dan berapa sisa jarak menuju puncak saat itu?",
      "opsi": [
        "Hari ke-5, sisa 15 km",
        "Hari ke-6, sisa 6 km",
        "Hari ke-6, sisa 10 km",
        "Hari ke-7, sisa 4 km"
      ],
      "benar": 1,
      "bahas": "Total jarak Tim A: Sₙ,A = (n/2)(2(4) + (n - 1)(2)) = n(n + 3). Total jarak Tim B: 9n. n(n + 3) = 9n ⇒ n + 3 = 9 ⇒ n = 6 hari. Jarak tempuh saat hari ke-6 = 9 × 6 = 54 km, sehingga sisa jarak = 60 - 54 = 6 km."
    },
    {
      "id": 47,
      "tanya": "[Deret Aritmatika] Sebuah tim merencanakan ekspedisi 10 hari dengan membawa total 155 bungkus ransum. Pada hari ke-1 mereka mengonsumsi 8 bungkus, dan konsumsi bertambah tetap 2 bungkus tiap hari karena medan makin berat. Bagaimana kecukupan ransum untuk seluruh 10 hari ekspedisi tersebut?",
      "opsi": [
        "Cukup, tersisa 15 bungkus",
        "Cukup, tersisa 10 bungkus",
        "Tidak cukup, kurang 15 bungkus",
        "Tidak cukup, kurang 20 bungkus"
      ],
      "benar": 2,
      "bahas": "Diketahui a = 8, b = 2, dan n = 10. S₁₀ = (10/2)(2(8) + 9(2)) = 5(16 + 18) = 5 × 34 = 170 bungkus. Karena hanya membawa 155 bungkus, persediaan tidak cukup dan kurang 170 - 155 = 15 bungkus."
    },
    {
      "id": 48,
      "tanya": "[Deret Aritmatika] Pembuatan jalur batu menuju puncak dikerjakan dengan penambahan panjang hasil kerja tetap tiap minggu. Total jalur yang selesai dalam 4 minggu pertama adalah 260 m, dan dalam 8 minggu pertama adalah 760 m. Total panjang jalur yang selesai dalam 12 minggu pertama adalah ….",
      "opsi": [
        "1.500 m",
        "1.480 m",
        "1.440 m",
        "1.380 m"
      ],
      "benar": 0,
      "bahas": "S₄ = 2(2a + 3b) = 260 ⇒ 2a + 3b = 130. S₈ = 4(2a + 7b) = 760 ⇒ 2a + 7b = 190. Eliminasi: 4b = 60 ⇒ b = 15, dan 2a = 130 - 45 = 85. S₁₂ = (12/2)(2a + 11b) = 6(85 + 165) = 6 × 250 = 1.500 m."
    },
    {
      "id": 49,
      "tanya": "[Deret Aritmatika] Pada pendakian lintas punggungan yang melelahkan, jarak tempuh pendaki pada hari ke-1 adalah 15 km, hari ke-2 adalah 13 km, hari ke-3 adalah 11 km, dan terus berkurang 2 km tiap hari hingga ia tidak dapat menempuh jarak positif lagi. Total jarak maksimum yang dapat ditempuh pendaki tersebut adalah ….",
      "opsi": [
        "60 km",
        "63 km",
        "64 km",
        "65 km"
      ],
      "benar": 2,
      "bahas": "a = 15, b = -2. Syarat jarak positif Uₙ > 0: 15 + (n - 1)(-2) > 0 ⇒ 17 - 2n > 0 ⇒ n < 8,5 ⇒ n_maks = 8. Saat n = 8, U₈ = 15 + 7(-2) = 1 km. S₈ = (8/2)(15 + 1) = 4 × 16 = 64 km."
    },
    {
      "id": 50,
      "tanya": "[Deret Aritmatika] Seorang porter memindahkan 10 dus logistik satu per satu dari Basecamp ke 10 titik perkemahan sepanjang jalur lurus. Titik ke-1 berjarak 40 m dari Basecamp, dan jarak antartitik berikutnya selalu 20 m. Jika porter mulai dari Basecamp dan selalu kembali ke Basecamp setelah meletakkan setiap dus (termasuk setelah dus ke-10), total jarak yang ditempuh porter adalah ….",
      "opsi": [
        "1.300 m",
        "2.200 m",
        "2.400 m",
        "2.600 m"
      ],
      "benar": 3,
      "bahas": "Jarak bolak-balik dus ke-1: a = 2 × 40 = 80 m. Selisih jarak bolak-balik tiap dus berikutnya: b = 2 × 20 = 40 m. S₁₀ = (10/2)(2(80) + 9(40)) = 5(160 + 360) = 5 × 520 = 2.600 m."
    },
    {
      "id": 51,
      "tanya": "[Barisan Geometri] Di lereng pegunungan yang lembap, Koloni Lumut A pada bulan ke-1 berluas 2 cm² dan berkembang menjadi 3 kali lipat tiap bulan. Koloni Lumut B pada bulan ke-1 berluas 16 cm² dan berkembang menjadi 3/2 kali lipat tiap bulan. Pada bulan ke berapakah luas kedua koloni lumut tepat sama?",
      "opsi": [
        "Bulan ke-3",
        "Bulan ke-4",
        "Bulan ke-5",
        "Bulan ke-6"
      ],
      "benar": 1,
      "bahas": "2 · 3ⁿ⁻¹ = 16 · (3/2)ⁿ⁻¹ ⇒ 2 · 3ⁿ⁻¹ = 16 · (3ⁿ⁻¹ / 2ⁿ⁻¹). 2ⁿ⁻¹ = 16 / 2 = 8 = 2³ ⇒ n - 1 = 3 ⇒ n = 4 (Bulan ke-4)."
    },
    {
      "id": 52,
      "tanya": "[Barisan Geometri] Tinggi tiga undakan air terjun pegunungan secara berurutan adalah (x - 2) m, (x + 2) m, dan (x + 10) m yang membentuk barisan geometri. Tinggi undakan air terjun yang tertinggi adalah ….",
      "opsi": [
        "12 m",
        "14 m",
        "16 m",
        "18 m"
      ],
      "benar": 2,
      "bahas": "Syarat barisan geometri U₂² = U₁ · U₃: (x + 2)² = (x - 2)(x + 10) ⇒ x² + 4x + 4 = x² + 8x - 20 ⇒ 4x = 24 ⇒ x = 6. Undakan tertinggi = x + 10 = 6 + 10 = 16 m."
    },
    {
      "id": 53,
      "tanya": "[Barisan Geometri] Banyak pendaki yang beristirahat di Pos 1 hingga Pos 5 membentuk barisan geometri dengan rasio positif. Hasil kali banyak pendaki di Pos 2 dan Pos 4 adalah 144, sedangkan banyak pendaki di Pos 5 adalah 48 orang. Banyak pendaki di Pos 1 adalah ….",
      "opsi": [
        "3 orang",
        "4 orang",
        "6 orang",
        "8 orang"
      ],
      "benar": 0,
      "bahas": "U₂ · U₄ = (ar)(ar³) = (ar²)² = U₃² = 144 ⇒ U₃ = 12. r² = U₅ / U₃ = 48 / 12 = 4 ⇒ r = 2. U₁ = U₃ / r² = 12 / 4 = 3 orang."
    },
    {
      "id": 54,
      "tanya": "[Barisan Geometri] Populasi burung endemik di kawasan pegunungan pada tahun ke-1 tercatat 1.250 ekor. Akibat kerusakan habitat, setiap tahun populasinya menyusut sebesar 20% dari tahun sebelumnya. Jumlah populasi burung tersebut pada tahun ke-4 adalah ….",
      "opsi": [
        "512 ekor",
        "600 ekor",
        "640 ekor",
        "800 ekor"
      ],
      "benar": 2,
      "bahas": "Menyusut 20% berarti tersisa 80%, sehingga r = 0,8 = 4/5. U₄ = 1.250 · (4/5)³ = 1.250 · (64/125) = 10 × 64 = 640 ekor."
    },
    {
      "id": 55,
      "tanya": "[Barisan Geometri] Jumlah pendaki di suatu gunung setiap bulan membentuk barisan geometri dengan rasio positif. Total pendaki bulan ke-1 dan ke-2 adalah 18 orang, sedangkan total pendaki bulan ke-3 dan ke-4 adalah 72 orang. Banyak pendaki pada bulan ke-6 adalah ….",
      "opsi": [
        "96 orang",
        "144 orang",
        "168 orang",
        "192 orang"
      ],
      "benar": 3,
      "bahas": "U₁ + U₂ = a(1 + r) = 18 dan U₃ + U₄ = ar²(1 + r) = 72. Bagi kedua persamaan: r² = 72 / 18 = 4 ⇒ r = 2. Substitusi: a(1 + 2) = 18 ⇒ a = 6. U₆ = 6 · 2⁵ = 6 · 32 = 192 orang."
    },
    {
      "id": 56,
      "tanya": "[Deret Geometri] Tim konservasi menanam bibit cemara gunung dengan pola deret geometri (rasio positif). Total bibit yang ditanam pada 3 hari pertama adalah 21 bibit, dan total pada 6 hari pertama adalah 189 bibit. Total bibit yang ditanam selama 7 hari pertama adalah ….",
      "opsi": [
        "378 bibit",
        "381 bibit",
        "384 bibit",
        "390 bibit"
      ],
      "benar": 1,
      "bahas": "S₆ = a(r⁶ - 1)/(r - 1) = [a(r³ - 1)/(r - 1)] · (r³ + 1) = S₃(r³ + 1). 189 = 21(r³ + 1) ⇒ r³ + 1 = 9 ⇒ r³ = 8 ⇒ r = 2. Dari S₃ = 21: a(2³ - 1)/(2 - 1) = 21 ⇒ 7a = 21 ⇒ a = 3. S₇ = 3(2⁷ - 1)/(2 - 1) = 3 × 127 = 381 bibit."
    },
    {
      "id": 57,
      "tanya": "[Deret Geometri] Seorang pemanjat tebing memotong tali sepanjang 155 m menjadi 5 bagian yang membentuk barisan geometri dengan rasio 2. Dua potongan terpendek digunakan sebagai tali tenda dan sisanya untuk lintasan tebing. Selisih panjang tali lintasan tebing dan tali tenda adalah ….",
      "opsi": [
        "115 m",
        "120 m",
        "125 m",
        "140 m"
      ],
      "benar": 2,
      "bahas": "S₅ = a(2⁵ - 1)/(2 - 1) = 155 ⇒ 31a = 155 ⇒ a = 5 m. Dua potongan terpendek (tali tenda): 5 + 10 = 15 m. Tiga potongan sisanya (lintasan tebing): 155 - 15 = 140 m. Selisih = 140 - 15 = 125 m."
    },
    {
      "id": 58,
      "tanya": "[Deret Geometri] Jarak tempuh dari Basecamp ke puncak adalah 22.000 m. Pada hari ke-1 seorang pendaki menempuh 8.100 m, dan karena kelelahan pada setiap hari berikutnya ia hanya mampu menempuh 2/3 dari jarak hari sebelumnya. Setelah berjalan selama 4 hari, sisa jarak menuju puncak adalah ….",
      "opsi": [
        "2.500 m",
        "3.000 m",
        "3.500 m",
        "4.500 m"
      ],
      "benar": 0,
      "bahas": "Diketahui a = 8.100, r = 2/3, dan n = 4. S₄ = 8.100(1 - (2/3)⁴) / (1 - 2/3) = 8.100(1 - 16/81) / (1/3) = 24.300 × (65/81) = 300 × 65 = 19.500 m. Sisa jarak menuju puncak = 22.000 - 19.500 = 2.500 m."
    },
    {
      "id": 59,
      "tanya": "[Deret Geometri] Donasi konservasi pegunungan pada bulan ke-1, ke-2, dan ke-3 selalu meningkat membentuk deret geometri dengan total Rp26.000.000. Jika donasi bulan ke-2 adalah Rp6.000.000, selisih donasi bulan ke-3 dan bulan ke-1 adalah ….",
      "opsi": [
        "Rp12.000.000",
        "Rp14.000.000",
        "Rp16.000.000",
        "Rp18.000.000"
      ],
      "benar": 2,
      "bahas": "Dalam jutaan rupiah, misalkan ketiga suku (6/r), 6, dan 6r (r > 1 karena meningkat). (6/r) + 6 + 6r = 26 ⇒ (6/r) + 6r = 20 ⇒ 6r² - 20r + 6 = 0 ⇒ 3r² - 10r + 3 = 0. (3r - 1)(r - 3) = 0 ⇒ r = 3. Donasi bulan ke-1 = 6/3 = 2 juta dan bulan ke-3 = 6 × 3 = 18 juta. Selisih = 18 - 2 = Rp16.000.000."
    },
    {
      "id": 60,
      "tanya": "[Deret Geometri] Seorang petugas Basecamp menyebarkan peringatan cuaca buruk berantai. Pada tahap ke-1 ia menghubungi 3 ketua regu. Pada tahap ke-2 setiap ketua regu menghubungi 3 pendaki lain, dan seterusnya mengikuti pola deret geometri. Jika total orang yang menerima peringatan (tidak termasuk petugas Basecamp) adalah 363 orang, sampai tahap ke berapa pesan tersebar dan berapa orang yang menerimanya pada tahap terakhir?",
      "opsi": [
        "Tahap ke-4, sebanyak 81 orang",
        "Tahap ke-5, sebanyak 162 orang",
        "Tahap ke-5, sebanyak 243 orang",
        "Tahap ke-6, sebanyak 729 orang"
      ],
      "benar": 2,
      "bahas": "Diketahui a = 3, r = 3, dan Sₙ = 363. 3(3ⁿ - 1) / (3 - 1) = 363 ⇒ 3(3ⁿ - 1) = 726 ⇒ 3ⁿ - 1 = 242 ⇒ 3ⁿ = 243 = 3⁵ ⇒ n = 5 (Tahap ke-5). Banyak penerima pada tahap terakhir (U₅) = 3 · 3⁴ = 3 × 81 = 243 orang."
    }
  ]
};

function acak(arr) {
  const salinan = arr.slice();
  for (let i = salinan.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [salinan[i], salinan[j]] = [salinan[j], salinan[i]];
  }
  return salinan;
}

// Menyusun paket 30 soal acak unik setiap pendaki/kelompok:
// Pos 1 = 10 Mudah, Pos 2 = 8 Sedang, Pos 3 = 6 Sulit, Pos 4 = 6 Acak (2 Mudah + 2 Sedang + 2 Sulit)
// Memisahkan 10 soal pertama khusus Mandiri dan 10 soal terakhir khusus Kelompok
// Urutan tetap diacak berbeda untuk setiap siswa / kelompok (total 30 soal unik per sesi)
// Memisahkan soal Mandiri (nomor ganjil) dan Kelompok (nomor genap)
// Keduanya 100% berbeda, tapi sama-sama berisi campuran seimbang Aritmatika & Geometri!
// Mandiri: 15 soal acak (Pos 1: 4M, Pos 2: 4S, Pos 3: 4H, Pos 4: 3 Acak [1M, 1S, 1H])
// Kelompok: 30 soal acak (Pos 1: 8M, Pos 2: 8S, Pos 3: 8H, Pos 4: 6 Acak [2M, 2S, 2H])
export function buatSoalPendakian(mode = "mandiri") {
  const pilihMode = (daftar) =>
    daftar.filter((_, idx) => (mode === "kelompok" ? idx % 2 === 1 : idx % 2 === 0));

  const poolMudah = acak(pilihMode(BANK_SOAL["1"]));
  const poolSedang = acak(pilihMode(BANK_SOAL["2"]));
  const poolSulit = acak(pilihMode(BANK_SOAL["3"]));

  if (mode === "mandiri") {
    const pos1 = poolMudah.slice(0, 4).map(s => ({ ...s, pos: 1, level: "Mudah", poin: 130 }));
    const pos2 = poolSedang.slice(0, 4).map(s => ({ ...s, pos: 2, level: "Sedang", poin: 181 }));
    const pos3 = poolSulit.slice(0, 4).map(s => ({ ...s, pos: 3, level: "Sulit", poin: 233 }));
    const pos4 = acak([
      ...poolMudah.slice(4, 5).map(s => ({ ...s, pos: 4, level: "Acak (Mudah)", poin: 286 })),
      ...poolSedang.slice(4, 5).map(s => ({ ...s, pos: 4, level: "Acak (Sedang)", poin: 286 })),
      ...poolSulit.slice(4, 5).map(s => ({ ...s, pos: 4, level: "Acak (Sulit)", poin: 286 }))
    ]);
    return [...pos1, ...pos2, ...pos3, ...pos4];
  }

  const pos1 = poolMudah.slice(0, 8).map(s => ({ ...s, pos: 1, level: "Mudah", poin: 130 }));
  const pos2 = poolSedang.slice(0, 8).map(s => ({ ...s, pos: 2, level: "Sedang", poin: 181 }));
  const pos3 = poolSulit.slice(0, 8).map(s => ({ ...s, pos: 3, level: "Sulit", poin: 233 }));
  const pos4 = acak([
    ...poolMudah.slice(8, 10).map(s => ({ ...s, pos: 4, level: "Acak (Mudah)", poin: 286 })),
    ...poolSedang.slice(8, 10).map(s => ({ ...s, pos: 4, level: "Acak (Sedang)", poin: 286 })),
    ...poolSulit.slice(8, 10).map(s => ({ ...s, pos: 4, level: "Acak (Sulit)", poin: 286 }))
  ]);
  return [...pos1, ...pos2, ...pos3, ...pos4];
}