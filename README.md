# 🤟 BISARA — Bahasa Isyarat Berbasis AI untuk Ruang Belajar

> Aplikasi web berbasis AI untuk mendeteksi dan menerjemahkan alfabet **BISINDO (A–Z)** secara real-time menggunakan kamera, ditenagai oleh **Google Teachable Machine** dan **TensorFlow.js**.

---

## 📌 Deskripsi

**BISARA** adalah aplikasi penerjemah bahasa isyarat berbasis kecerdasan buatan yang dirancang untuk mendukung **pendidikan inklusif** di Sekolah Luar Biasa (SLB-B) Indonesia. Dengan memanfaatkan webcam dan model AI yang dilatih menggunakan Google Teachable Machine, BISARA mampu mendeteksi alfabet BISINDO secara real-time langsung di browser — tanpa perlu instalasi apapun.

---

## ✨ Fitur Utama

- 🎥 **Deteksi Real-Time** — Mengenali gerakan tangan alfabet BISINDO A–Z via webcam
- 🧠 **AI Berbasis Teachable Machine** — Model dapat dilatih ulang dan disesuaikan
- 📝 **Pembentuk Kata Otomatis** — Tahan pose 1.5 detik untuk menambah huruf ke kata
- 🕑 **Riwayat Kata** — Menyimpan kata-kata yang telah terbentuk
- 📖 **Referensi Alfabet** — Panduan visual alfabet BISINDO A–Z
- 📱 **Responsif** — Berjalan di browser modern tanpa instalasi tambahan

---

## 🛠️ Teknologi yang Digunakan

| Teknologi | Keterangan |
|-----------|-----------|
| HTML5 | Struktur halaman web |
| CSS3 | Styling dan animasi antarmuka |
| JavaScript | Logika deteksi dan interaksi UI |
| TensorFlow.js | Library ML untuk inferensi model di browser |
| Google Teachable Machine | Platform pelatihan model klasifikasi gambar |

---

## 🗂️ Struktur Direktori

```
BISARA-Bahasa-Isyarat-Berbasis-AI/
├── css/
│   └── style.css               # Styling utama aplikasi
├── js/
│   └── script.js               # Logika AI, kamera, dan UI
├── tm-project/
│   └── bisara-bisindo.tm       # ← File project Teachable Machine (bisa dibuka & diedit)
└── index.html                  # Halaman utama aplikasi
```

---

## 🚀 Cara Menggunakan Aplikasi

### Langkah 1 — Clone Repository
```bash
git clone https://github.com/sahal-shinee/BISARA-Bahasa-Isyarat-Berbasis-AI.git
cd BISARA-Bahasa-Isyarat-Berbasis-AI
```

### Langkah 2 — Buka Project di Teachable Machine
1. Buka [teachablemachine.withgoogle.com](https://teachablemachine.withgoogle.com)
2. Klik **"Get Started"** → **"Image Project"** → **"Standard image model"**
3. Klik ikon **titik tiga (⋮)** di pojok kanan atas → **"Open project from file"**
4. Pilih file `tm-project/bisara-bisindo.tm` dari folder yang sudah di-clone

> 💡 **Opsional:** Sebelum ekspor, kamu bisa menambahkan data fotomu sendiri untuk meningkatkan akurasi. Lihat bagian [Menambahkan Data](#-opsional-menambahkan-data-latih) di bawah.

### Langkah 3 — Ekspor Model
1. Klik **"Export Model"** di pojok kanan atas Teachable Machine
2. Pilih tab **"Tensorflow.js"**
3. Klik **"Upload my model"** — tunggu hingga proses selesai
4. **Salin link** yang muncul (format: `https://teachablemachine.withgoogle.com/models/XXXXXXXX/`)

### Langkah 4 — Jalankan Aplikasi BISARA
Buka `index.html` menggunakan **Live Server** di VS Code, atau jalankan via terminal:
```bash
python -m http.server 8000
# Akses di browser: http://localhost:8000
```

### Langkah 5 — Muat Model
1. Tempel link model (dari Langkah 3) ke kolom input yang tersedia
2. Klik **"⚡ Muat Model"**
3. Tekan **"▶ Mulai Kamera"** dan mulai gunakan!

---

## ➕ (Opsional) Menambahkan Data Latih

Jika ingin meningkatkan akurasi dengan menambahkan data fotomu sendiri:

1. Setelah membuka project di Teachable Machine (Langkah 2), kamu akan melihat **26 kelas** alfabet A–Z
2. Pilih kelas huruf yang ingin ditambah datanya
3. Klik **"Webcam"** untuk merekam pose langsung, atau **"Upload"** untuk mengunggah foto
4. Klik **"Train Model"** untuk melatih ulang model
5. Lanjutkan ke **Langkah 3** untuk ekspor model yang sudah diperbarui

### 📦 Dataset Referensi

Dataset yang digunakan untuk melatih model awal tersedia secara terbuka:

> **BISINDO Indonesian Sign Language: Alphabet Image Data**
> Kontributor: Samuel Ady Sanjaya — Universitas Multimedia Nusantara
> Lisensi: **CC BY 4.0**
> 🔗 [https://data.mendeley.com/datasets/ywnjpbcz8m/1](https://data.mendeley.com/datasets/ywnjpbcz8m/1)

Dataset ini mencakup 26 huruf BISINDO dengan variasi latar belakang, perangkat, dan individu yang berbeda — tersedia dalam versi original maupun yang telah dikompresi dan dipreproses.

---

## 💡 Tips untuk Hasil Deteksi Terbaik

- Gunakan **latar belakang polos** (putih atau gelap) agar tangan mudah terdeteksi
- Pastikan **pencahayaan cukup** dan merata
- Posisikan tangan di **tengah frame** kamera
- Gunakan browser **Chrome atau Edge** untuk performa terbaik
- Saat melatih ulang model, gunakan **minimal 50–100 foto per huruf** agar akurasi optimal

---

## 🎯 Tujuan & Dampak

BISARA dirancang untuk:
- Membantu komunikasi antara siswa tunarungu dan guru di SLB-B Indonesia
- Menjadi media belajar BISINDO yang interaktif dan menyenangkan
- Membuktikan bahwa AI dapat dimanfaatkan untuk pendidikan inklusif yang lebih baik

---

## 👨‍💻 Developer

Dikembangkan oleh **Muhamad Sahal Nurjamil**

[![Instagram](https://img.shields.io/badge/Instagram-@sahaljm__-E4405F?style=flat&logo=instagram)](https://www.instagram.com/sahaljm_/)

---

## 📄 Lisensi

Proyek ini dikembangkan untuk keperluan edukasi dan mendukung pendidikan inklusif Indonesia.
Dataset yang digunakan berlisensi **CC BY 4.0** — bebas digunakan dengan tetap mencantumkan atribusi kepada kontributor aslinya.