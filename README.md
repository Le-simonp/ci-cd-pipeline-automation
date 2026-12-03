# Simple CI/CD Pipeline

Alur: `git push` → **Test** → **Build & Push image (GHCR)** → **Deploy ke server (SSH)**

## Struktur
```
src/            app Express (/ dan /health)
test/           unit test (node:test, tanpa library tambahan)
Dockerfile      image produksi
docker-compose.yml   dipakai di server
.github/workflows/cicd.yml   pipeline
```

## Jalankan lokal
```bash
npm install
npm test
npm start          # http://localhost:3000
docker build -t simple-cicd . && docker run -p 3000:3000 simple-cicd
```

## Setup
1. Push project ke repo GitHub (nama repo bebas, branch `main`).
2. Di server (VPS Ubuntu): install Docker, lalu
   ```bash
   mkdir ~/simple-cicd
   # copy docker-compose.yml ke ~/simple-cicd/
   ```
3. Buat SSH key khusus deploy: `ssh-keygen -t ed25519 -f deploy_key`
   - public key → `~/.ssh/authorized_keys` di server
   - private key → GitHub Secret `SERVER_SSH_KEY`
4. Buat Personal Access Token (scope `read:packages`) → Secret `GHCR_PAT`
5. Tambah Secrets lain: `SERVER_HOST`, `SERVER_USER`
6. Push ke `main`, lihat tab **Actions**.

> Belum punya server? Hapus job `deploy`, pipeline tetap jalan sampai image ter-push ke GHCR.

## Ide pengembangan
- Tambah lint (ESLint) & scan image (Trivy) di job `test`/`build`
- Notifikasi Telegram/Discord saat deploy
- Pisah environment staging & production
- Rollback pakai tag `${{ github.sha }}`
