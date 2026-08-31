# REFLEKSI CODING QUEST – 20 LEVEL

Aplikasi ice breaking/refleksi coding untuk pembelajaran HTML, CSS, dan JavaScript.

## Fitur
- Input nama siswa dan nomor absen sebelum bermain.
- 20 level bertahap.
- Materi HTML, CSS, JavaScript, logika, ice breaking, dan refleksi.
- Skor +5 untuk jawaban benar.
- Feedback langsung.
- Progress otomatis tersimpan menggunakan `localStorage`.
- Hasil akhir dapat disimpan sebagai JSON dan CSV.
- Responsive untuk HP/laptop.
- Siap di-hosting dengan GitHub Pages.

## Struktur
- `index.html`
- `style.css`
- `script.js`

## GitHub Pages
1. Buat repository baru, misalnya `refleksi-coding-quest`.
2. Upload ketiga file tersebut ke repository.
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`.
6. Save. GitHub akan memberikan alamat Pages.

## Catatan database
GitHub Pages adalah hosting static. Browser dapat menyimpan hasil lokal melalui `localStorage`, tetapi GitHub Pages tidak menyediakan database server untuk menerima data siswa.

Untuk database terpusat yang dapat dilihat guru dari banyak perangkat, sambungkan fungsi `finishGame()` / `getResult()` ke Firebase, Supabase, Google Apps Script, atau backend sekolah. Jangan menaruh GitHub Personal Access Token di JavaScript frontend.
