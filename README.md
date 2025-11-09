# ⚽ Predator Store

Predator Store là website bán áo bóng đá chính hãng, xây dựng bằng **React (frontend)** và **Node.js + Express + MySQL (backend)**.

## 🚀 Tech Stack
- Frontend: React + Vite + Context API + Axios
- Backend: Node.js + Express + MySQL
- Authentication: JWT
- Styling: Bootstrap / Tailwind CSS
- Upload: Multer

## 📁 Cấu trúc thư mục
PREDATOR_STORE/
├── backend/
│   ├── config/
│   │   └── db.js                  # Kết nối cơ sở dữ liệu
│   ├── controllers/
│   │   ├── adminController.js     # Xử lý logic cho Admin
│   │   ├── orderController.js     # Xử lý logic Đơn hàng
│   │   └── productController.js   # Xử lý logic Sản phẩm
│   ├── middleware/
│   │   ├── authMiddleware.js      # Xác thực người dùng
│   │   └── errorMiddleware.js     # Xử lý lỗi chung
│   ├── models/
│   │   ├── adminModel.js          # Schema cho Admin
│   │   ├── categoryModel.js       # Schema cho Danh mục
│   │   ├── orderModel.js          # Schema cho Đơn hàng
│   │   ├── productModel.js        # Schema cho Sản phẩm
│   │   └── userModel.js           # Schema cho Người dùng
│   ├── routes/
│   │   ├── adminRoutes.js         # Định nghĩa API Admin
│   │   ├── orderRoutes.js         # Định nghĩa API Đơn hàng
│   │   ├── productRoutes.js       # Định nghĩa API Sản phẩm
│   │   └── userRoutes.js          # Định nghĩa API Người dùng
│   ├── utils/
│   │   ├── generateToken.js       # Tạo token xác thực
│   │   └── sendEmail.js           # Gửi email (nếu có)
│   ├── .env                       # Biến môi trường (PORT, MONGO_URI, JWT_SECRET...)
│   └── server.js                  # File chính chạy server backend
│
└── frontend/
    ├── src/
    │   ├── api/
    │   │   ├── adminApi.js        # Gọi API Admin từ frontend
    │   │   ├── productApi.js      # Gọi API Sản phẩm từ frontend
    │   │   └── userApi.js         # Gọi API Người dùng từ frontend
    │   ├── assets/
    │   │   ├── images/            # Hình ảnh tĩnh
    │   │   └── styles/
    │   │       └── main.css       # CSS chính
    │   ├── components/
    │   │   ├── Footer.jsx         # Chân trang
    │   │   ├── Header.jsx         # Đầu trang (Menu, Logo)
    │   │   ├── ProductCard.jsx    # Hiển thị thông tin tóm tắt sản phẩm
    │   │   └── Sidebar.jsx        # Thanh bên (cho trang Admin/Lọc sản phẩm)
    │   ├── context/
    │   │   ├── AuthContext.jsx    # Quản lý trạng thái đăng nhập
    │   │   └── CartContext.jsx    # Quản lý giỏ hàng
    │   ├── hooks/                 # Custom hooks (nếu có)
    │   ├── pages/
    │   │   ├── AdminDashboard.jsx # Trang quản trị viên
    │   │   ├── Cart.jsx           # Trang giỏ hàng
    │   │   ├── Checkout.jsx       # Trang thanh toán
    │   │   ├── Home.jsx           # Trang chủ
    │   │   ├── Login.jsx          # Trang đăng nhập
    │   │   ├── OrderHistory.jsx   # Trang lịch sử đơn hàng
    │   │   ├── Products.jsx       # Trang danh sách sản phẩm
    │   │   └── Register.jsx       # Trang đăng ký
    │   ├── App.jsx                # Component gốc, định nghĩa routing
    │   ├── main.jsx               # Điểm bắt đầu của React app
    │   └── config.js              # Cấu hình frontend (API URL...)
    ├── index.html                 # File HTML chính
    └── vite.config.js             # Cấu hình Vite

## 🧠 Tác giả
Sinh viên: Trương Hoàng Cung   
Đồ án: Hệ thống bán áo bóng đá trực tuyến - Predator Store
