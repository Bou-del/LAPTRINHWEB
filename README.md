# 🎵 MusicGear – Website Dụng Cụ Âm Nhạc

Website đồ án bán hàng âm nhạc "MusicGear" xây dựng bằng Next.js (App Router) + Prisma + SQLite.

## 📸 Ảnh chụp màn hình

| Trang chủ | Admin Dashboard |
|-----------|----------------|
| Trang sản phẩm với tìm kiếm và lọc | Quản lý sản phẩm |
| Giỏ hàng | Đặt hàng thành công |

## 🛠 Công nghệ sử dụng

- **Frontend + Backend**: Next.js 16 (App Router) + JavaScript (không TypeScript)
- **CSS**: CSS thuần (file `styles/global.css`)
- **Database**: SQLite + Prisma ORM
- **Xác thực**: Session cookie tự code (HMAC signed token, không dùng NextAuth)
- **Mã hóa mật khẩu**: bcryptjs

## 📁 Cấu trúc thư mục

```
├── app/
│   ├── api/                    # API Routes
│   │   ├── auth/               # Đăng nhập / đăng ký / đăng xuất / me
│   │   ├── products/           # Danh sách + chi tiết sản phẩm
│   │   ├── categories/         # Danh mục
│   │   ├── cart/               # Giỏ hàng
│   │   ├── orders/             # Đơn hàng người dùng
│   │   └── admin/              # API admin (products, orders, stats)
│   ├── admin/                  # Trang quản trị
│   │   ├── page.js             # Dashboard
│   │   ├── products/           # CRUD sản phẩm
│   │   └── orders/             # Quản lý đơn hàng
│   ├── products/               # Danh sách + chi tiết sản phẩm
│   ├── cart/                   # Giỏ hàng
│   ├── checkout/               # Đặt hàng
│   ├── order-success/          # Trang thành công
│   ├── account/                # Tài khoản người dùng
│   ├── login/                  # Đăng nhập
│   ├── register/               # Đăng ký
│   ├── layout.js               # Layout chính
│   └── page.js                 # Trang chủ
├── components/
│   ├── Navbar.js               # Thanh điều hướng
│   ├── Footer.js               # Chân trang
│   └── ProductCard.js          # Card sản phẩm
├── lib/
│   ├── db.js                   # Prisma client singleton
│   └── auth.js                 # Session cookie (HMAC signed)
├── prisma/
│   ├── schema.prisma           # Database schema
│   └── seed.js                 # Dữ liệu mẫu
└── styles/
    └── global.css              # CSS toàn cục
```

## �� Hướng dẫn chạy dự án

### Yêu cầu
- Node.js >= 18
- npm

### Các bước

```bash
# 1. Cài đặt dependencies
npm install

# 2. Tạo và migrate database
npx prisma migrate dev

# 3. Seed dữ liệu mẫu
npx prisma db seed

# 4. Chạy server phát triển
npm run dev
```

Mở trình duyệt và truy cập: **http://localhost:3000**

## 👤 Tài khoản mặc định

| Vai trò | Email | Mật khẩu |
|---------|-------|----------|
| Admin | admin@musicgear.local | Admin123 |
| User | user@musicgear.local | User123 |

## ✨ Chức năng

### Người dùng
- **Trang chủ**: Banner, danh mục, sản phẩm nổi bật
- **Trang sản phẩm**: Danh sách, tìm kiếm theo tên, lọc theo danh mục, phân trang
- **Chi tiết sản phẩm**: Hình ảnh, mô tả, giá, tồn kho, nút "Thêm vào giỏ"
- **Giỏ hàng**: Xem giỏ, đổi số lượng, xóa, tính tổng
- **Đặt hàng**: Form thông tin giao hàng, xác nhận đơn, trang thành công
- **Tài khoản**: Đăng ký / đăng nhập / đăng xuất, lịch sử đơn hàng

### Quản trị (/admin)
- **Dashboard**: Thống kê đơn hàng, sản phẩm, người dùng, doanh thu
- **Sản phẩm**: Thêm / sửa / xóa sản phẩm
- **Đơn hàng**: Xem danh sách, đổi trạng thái (PENDING/DONE/CANCELLED)

## 🗃 Database Schema

- **User**: id, name, email, passwordHash, role (USER/ADMIN), createdAt
- **Category**: id, name, slug
- **Product**: id, name, slug, description, price, stock, imageUrl, categoryId, createdAt
- **CartItem**: id, userId, productId, quantity
- **Order**: id, userId, status, total, shippingName, shippingPhone, shippingAddress, note, createdAt
- **OrderItem**: id, orderId, productId, quantity, price

## 📦 Dữ liệu mẫu

- 6 danh mục: Đàn Guitar, Đàn Piano & Keyboard, Trống & Bộ gõ, Nhạc cụ thổi, Amply & Loa, Phụ kiện âm nhạc
- 20 sản phẩm với ảnh placeholder
- 2 tài khoản (admin + user)

## 🔐 Bảo mật

- Mật khẩu được hash bằng bcryptjs (salt rounds: 10)
- Session sử dụng HMAC-SHA256 signed cookie (không lưu server-side)
- API admin được bảo vệ, chỉ ADMIN mới truy cập được
- httpOnly cookie để tránh XSS
