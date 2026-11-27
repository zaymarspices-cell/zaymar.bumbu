# ZAYMAR BUMBU — Website Starter

## Deploy ke Vercel
1. Upload seluruh isi folder ini ke repository GitHub `zaymarspices-cell/zaymar.bumbu` (branch `main`).
2. Di Vercel pilih **Add New → Project**, import repository tersebut.
3. Framework Preset: **Other**. Build Command: kosong. Output Directory: `.`. Install Command: kosong.
4. Deploy.

## Mengubah katalog sementara
Edit `content/products.json`. Setiap produk berisi `name`, `description`, `price`, dan `image`. Foto yang diunggah ke folder `uploads/` dapat direferensikan misalnya `/uploads/nama-foto.jpg`.

## Dashboard admin
Halaman admin berada di `/admin/`. Konfigurasi CMS sudah diarahkan ke repo GitHub, tetapi login OAuth **belum aktif**. Sebelum dashboard dapat digunakan untuk login dan upload foto, perlu membuat GitHub OAuth App dan memasang endpoint OAuth yang aman; ganti `GANTI-DENGAN-OAUTH-ENDPOINT` pada `admin/config.yml`. Jangan pernah memasukkan GitHub Client Secret ke file publik atau repository.

## Kontak
WhatsApp: 0852-1826-7489
Instagram: @zaymarbumbu

Catatan: URL `zaymar-bumbu.vercel.app` hanya target nama proyek; URL final mengikuti nama yang tersedia di akun Vercel.
