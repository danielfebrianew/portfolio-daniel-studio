# Portfolio Daniel Studio

Sanity Studio untuk website di folder sebelah, `../portfolio-daniel`. Studio dan Next.js memiliki dependensi dan proses build sendiri.

## Membuka CMS

Buka [Studio online](https://portfolio-daniel.sanity.studio/) dan masuk dengan akun Sanity yang punya akses ke proyek. Untuk mengedit konten, cukup gunakan Studio online dan pilih Publish. Server lokal tidak perlu berjalan.

Setelah mengubah kode atau skema Studio, jalankan `bun run check` lalu `bun run sanity deploy --schema-required` dari folder ini. Target hosting sudah diatur di `sanity.cli.ts`.

## Menjalankan Studio untuk pengembangan lokal

Gunakan Node.js 24 dan Bun. Untuk instalasi baru, salin `.env.example` ke `.env.local`. Isi project ID dan dataset sesuai `NEXT_PUBLIC_SANITY_PROJECT_ID` dan `NEXT_PUBLIC_SANITY_DATASET` pada website. Variabel `SANITY_STUDIO_*` terlihat oleh browser, jadi jangan menyimpan token di sana.

```sh
bun install --frozen-lockfile
bun run dev
```

Buka [localhost:3333](http://localhost:3333) dan masuk dengan akun yang punya akses ke proyek Sanity. Studio lokal menggunakan dataset yang dikonfigurasi. Jika dataset tersebut production, Publish akan mengubah konten produksi.

## Mengelola konten

- **CV** — pilih PDF yang aman untuk publik, lalu Publish. Tombol Resume di website mengarah ke `/resume`. Setiap unduhan mencari PDF terbit langsung di Sanity. Jika CV ditarik, tautan akan mengembalikan 404.
- **Work experience** — atur posisi dan urutannya di Jobs, lalu sunting Education. Homepage menampilkan Homepage summary untuk tiap posisi. Additional highlights dan Products built tersimpan di Studio.
- **Projects** — buka proyek atau buat baru. Gambar pertama menjadi sampul. Di Visibility, aktifkan Featured untuk menampilkan proyek, atau Archived untuk menyembunyikannya. Simpan perubahan dengan Publish. Sort order yang lebih kecil tampil lebih awal.

Homepage mengambil data terbit dengan interval revalidasi 60 detik. Setelah interval berlalu, kunjungan berikutnya bisa memicu penyegaran cache. Perubahan pada kode frontend harus di-deploy sebelum fitur baru tersedia di website publik.

## Pemeriksaan

```sh
bun run check
bun run build
```

Setelah mengubah schema atau kueri, jalankan `bun run typegen` untuk memperbarui `../portfolio-daniel/sanity.types.ts`. Proses ini membutuhkan folder website di sebelah Studio.

Migrasi awal CV dan pengalaman dari website sudah dijalankan. Skrip `scripts/migrate-portfolio.ts` membandingkan isi dokumen yang ada dengan data awal dan tidak menimpa perubahan editor. Untuk pembaruan rutin, gunakan Studio.
