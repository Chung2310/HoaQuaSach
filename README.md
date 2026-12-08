# Hoa Quả Sạch

Giao diện Next.js và API Express dùng chung một HTTP server. Express xử lý `/api/*`, còn Next.js phục vụ giao diện. Mã backend trong `server/` lưu dữ liệu vào MongoDB và tải ảnh lên Cloudinary.

## Cấu hình và chạy

Cài Node.js 22 trở lên và chuẩn bị một MongoDB cục bộ hoặc MongoDB Atlas. Chạy từ thư mục gốc:

```powershell
npm ci --legacy-peer-deps
npm --prefix server ci
```

Trên máy mới, sao chép `.env.example` thành `.env` tại thư mục gốc, cạnh `package.json`. Khi chạy trực tiếp, API và lệnh nhập dữ liệu đọc file này; Docker Compose truyền các biến từ file vào container.

- **MongoDB** — đặt `MONGODB_URI` với tên cơ sở dữ liệu, ví dụ `mongodb://127.0.0.1:27017/hoaquasach`. Nếu máy chủ yêu cầu xác thực, điền `MONGODB_USER`, `MONGODB_PASSWORD` và `MONGODB_AUTH_SOURCE` (mặc định `admin`). Tài khoản và `authSource` ghi trong URI được ưu tiên.
- **Cloudinary** — điền `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY` và `CLOUDINARY_API_SECRET` của cửa hàng. API tải ảnh và lệnh nhập ảnh dùng chung cấu hình này.
- **Quản trị** — đặt `ADMIN_EMAIL` và `ADMIN_PASSWORD` (ít nhất 6 ký tự).
- **Cổng ứng dụng** — đặt `PORT=9002` cho cả giao diện và API.

Chạy giao diện và API bằng một lệnh:

```powershell
npm run dev
```

Mở [cửa hàng](http://localhost:9002), [trang đăng nhập quản trị](http://localhost:9002/admin/login) hoặc [API sản phẩm](http://localhost:9002/api/products). Để chạy production, dùng `npm run build` rồi `npm start`. Dùng HTTPS khi triển khai để cookie quản trị hoạt động.

## CI/CD với GitHub Actions

Workflow `.github/workflows/cd.yml` theo mô hình của ERP: pull request chạy kiểm tra kiểu dữ liệu và build; push lên `develop` hoặc `production` sẽ build Docker image, đẩy lên GitHub Container Registry (GHCR), rồi cập nhật VPS tương ứng.

| Nhánh | Môi trường | Thư mục trên VPS | Container |
| --- | --- | --- | --- |
| `develop` | Staging | `/opt/hoaquasach/staging` | `hoaquasach-staging` |
| `production` | Production | `/opt/hoaquasach/production` | `hoaquasach-production` |

### Cấu hình GitHub Actions

Trong **Repository → Settings → Secrets and variables → Actions**, thêm các giá trị:

- `SSH_HOST`, `SSH_USER`, `SSH_KEY`; `SSH_PORT` tùy chọn, mặc định `22` — VPS staging.
- `ENV_FILE` — toàn bộ nội dung `.env` dùng cho staging; có thể bỏ qua nếu VPS đã có `.env` tại thư mục deploy.
- `SSH_HOST_PROD`, `SSH_USER_PROD`, `SSH_KEY_PROD`; `SSH_PORT_PROD` tùy chọn — VPS production.
- `ENV_FILE_PROD` — toàn bộ nội dung `.env` dùng cho production; có thể bỏ qua nếu VPS đã có `.env` tại thư mục deploy.

Nên lưu các giá trị này dưới dạng **Secrets**. Mỗi file `.env` cần có ít nhất `MONGODB_URI`, `ADMIN_EMAIL` và `ADMIN_PASSWORD`, cùng các biến Cloudinary cần dùng. Dùng cơ sở dữ liệu riêng cho staging và production. Workflow cập nhật `.env` từ GitHub Secrets nếu có, nếu không sẽ giữ file có sẵn trên VPS; file được đặt quyền chỉ chủ sở hữu đọc/ghi. Docker Compose đọc file để truyền biến vào container, không mount file vào container.

VPS cần Docker Engine, Docker Compose v2 và cho phép truy cập cổng ứng dụng. Workflow dùng chung Docker network `default_network` như ERP, tự tạo network nếu VPS chưa có. `PORT` trong `.env` điều khiển cả cổng host và cổng ứng dụng trong container; mặc định là `9002`. Nếu staging và production nằm cùng VPS, đặt `PORT` khác nhau trong từng `.env` (ví dụ `9002` và `9003`). Workflow đăng nhập GHCR để kéo image, chờ health check API thành công rồi mới báo deploy hoàn tất. Image được gắn tag theo nhánh và commit SHA.

Có thể tự build image trên máy đã cài Docker:

```sh
docker build -t ghcr.io/chung2310/hoaquasach:local .
```

## Nhập dữ liệu Firestore cũ

Chạy từ thư mục gốc với đường dẫn bản sao lưu tính từ thư mục `server/`:

```powershell
npm --prefix server run import -- ../firebase-backup/20261208-093524
```

Lệnh giữ ID, ngày tạo và URL ảnh, thêm các bản ghi còn thiếu và bỏ qua bản ghi đã tồn tại. Sau khi cấu hình Cloudinary, chạy thêm:

```powershell
npm --prefix server run import -- ../firebase-backup/20261208-093524 --images
```

Tùy chọn `--images` chuyển ảnh còn dùng URL Firebase Storage sang Cloudinary. Mỗi bản ghi chỉ đổi URL sau khi tải ảnh đó thành công. Có thể chạy lại khi bị gián đoạn.
