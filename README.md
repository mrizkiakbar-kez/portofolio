
  # Personal Portfolio Website - Rizki

  Portfolio pribadi dibangun dengan React + Vite.

  ## Menjalankan secara lokal

  1. Install dependencies: `npm install`
  2. Jalankan dev server: `npm run dev`

  ## Deploy ke GitHub Pages

  1. Buat repository baru di GitHub, misalnya `portfolio`.
  2. Buka file `vite.config.ts`, ganti `REPO_NAME` pada baris berikut dengan nama repository kamu:
     ```ts
     base: process.env.GITHUB_PAGES === 'true' ? '/REPO_NAME/' : '/',
     ```
     Contoh jika nama repo `portfolio`, jadi `/portfolio/`.
  3. Push semua file project ini ke branch `main` repository tersebut.
  4. Di GitHub, buka tab **Settings > Pages**, pada bagian **Build and deployment**, pilih **Source: GitHub Actions**.
  5. Tunggu workflow "Deploy to GitHub Pages" selesai berjalan (cek tab **Actions**). Setelah selesai, website akan tersedia di:
     ```
     https://<username-github>.github.io/REPO_NAME/
     ```

  Workflow deploy otomatis sudah disiapkan di `.github/workflows/deploy.yml`, jadi setiap kali push ke `main`, website akan otomatis di-build dan di-deploy ulang.
