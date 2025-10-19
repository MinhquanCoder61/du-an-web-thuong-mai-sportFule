const express = require('express');
const app = express();
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv/config');


// Kiểm tra biến môi trường
if (!process.env.CONNECTION_STRING || !process.env.PORT) {
  console.error('Thiếu biến môi trường CONNECTION_STRING hoặc PORT');
  process.exit(1);
}

// Middleware
app.use(cors());
app.options('*', cors());
app.use(bodyParser.json());

//Router
const categoryRoutes = require('./routes/categories');
const subCatRoutes = require('./routes/subCat');
const productRoutes = require('./routes/products');
const userRoutes = require('./routes/user');
const cartRoutes = require('./routes/cart');
const ProductReviewRoutes = require('./routes/productReview');
const myListRoutes = require('./routes/MyList');
const orderRoutes = require('./routes/order');
const searchRoutes = require('./routes/seach');



app.use(`/api/user`, userRoutes);
app.use("/uploads", express.static("uploads"));
app.use(`/api/category`, categoryRoutes);
app.use(`/api/subCat`, subCatRoutes);
app.use(`/api/products`, productRoutes);
app.use(`/api/cart`, cartRoutes);
app.use(`/api/productReviews`, ProductReviewRoutes);
app.use(`/api/myList`, myListRoutes);
app.use(`/api/order`, orderRoutes);
app.use(`/api/search`, searchRoutes);
// Kết nối MongoDB
mongoose.connect(process.env.CONNECTION_STRING, {

})
  .then(() => {
    console.log('Kết nối tới MongoDB thành công!');
    app.listen(process.env.PORT, (err) => {
      if (err) {
        console.error('Lỗi khởi động server:', err);
        process.exit(1);
      }
      console.log(`Server đang chạy tại http://localhost:${process.env.PORT}`);
    });
  })
  .catch((error) => {
    console.error('Kết nối MongoDB thất bại:', error);
    process.exit(1);
  });

// Đảm bảo đóng kết nối khi ứng dụng dừng
process.on('SIGINT', async () => {
  await mongoose.connection.close();
  console.log('Đã ngắt kết nối MongoDB');
  process.exit(0);
});
