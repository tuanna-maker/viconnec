# Viconnec — Docker (local + prod) & deploy

SPA **Vite + React**; backend **Supabase Cloud**. Chỉ hai compose + một `.env`.

## File

| File | Vai trò |
|------|--------|
| `docker-compose.local.yml` | Build + chạy local (`viconnec-web:local`). |
| `docker-compose.prod.yml` | **Chỉ image** — dùng trên server (sau khi upload đổi tên thành `docker-compose.yml`). |
| `.env` | Biến build (`VITE_*`) + image/cổng (`DOCKER_IMAGE`, `PROD_WEB_PORT`, …). **Không commit.** |
| `.env.example` | Mẫu (commit được). |
| `scripts/deploy.ps1` / `scripts/deploy.sh` | Build `Dockerfile` + `.env` → `docker save` → scp → server backup/rename → `load` → `compose up`. |

## Local

```bash
cp .env.example .env   # nếu chưa có
# sửa .env (Supabase thật)

docker compose --env-file .env -f docker-compose.local.yml up --build
```

Trình duyệt: **http://localhost:8090** (cổng ghi cố định trong `docker-compose.local.yml`, không qua biến môi trường — tránh Windows/shell ghi đè thành 8080).

## Deploy một lệnh

Máy cần: Docker, OpenSSH (`ssh`, `scp`). Trên server mặc định: `root@14.225.217.232:/root/deloyment_production/viconnec`.

```powershell
cd d:\viconnec\viconnec
.\scripts\deploy.ps1
```

```bash
./scripts/deploy.sh
```

Ghi đè: `DEPLOY_HOST`, `DEPLOY_USER`, `REMOTE_PATH`.

**Cổng public web (server):** mặc định **`8081`** (`PROD_WEB_PORT` trong `.env`) — tránh trùng các dịch vụ hay dùng như 8080, 8888, 9000, 5173, … Truy cập: `http://<SERVER_IP>:8081/`.

Luồng: kiểm tra `.env` (đủ `VITE_*`, `DOCKER_IMAGE`) → `docker build` → `docker save` → scp `viconnec-web.tar`, `.env` → `.env.upload`, `docker-compose.prod.yml` → `docker-compose.upload.yml` → SSH: backup `.env` / `docker-compose.yml` vào `backups/` → đổi tên upload → `docker load` → `docker compose --env-file .env up -d --force-recreate`.

Trên server lâu dài: **`.env`**, **`backups/`**, **`docker-compose.yml`**.

## Registry (tuỳ chọn)

Đặt trong `.env`: `DOCKER_IMAGE=registry/...`, `COMPOSE_PULL_POLICY=always`, rồi trên server chỉ `pull` + `up` (không cần tar nếu workflow khác).
