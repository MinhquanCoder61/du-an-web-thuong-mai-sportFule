const mongoose = require('mongoose');

const orderSchema = mongoose.Schema({
    userId: { // Liên kết đến người dùng đã tạo đơn hàng
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', // Tên collection User
        required: true,
    },
    customerName: { // Tên khách hàng
        type: String,
        required: true,
    },
    phoneNumber: { // Số điện thoại
        type: String,
        required: true,
    },
    email: { // Email khách hàng
        type: String,
        required: true,
    },
    address: { // Địa chỉ giao hàng
        type: String,
        required: true,
    },
    orderItems: [ // Danh sách sản phẩm trong đơn hàng
        {
            productId: {
                type: mongoose.Schema.Types.ObjectId, // Liên kết đến sản phẩm
                ref: 'Product',
                required: true,
            },
            productTitle: { // Tên sản phẩm
                type: String,
                required: true,
            },
            quantity: { // Số lượng
                type: Number,
                required: true,
            },
            price: { // Giá từng sản phẩm
                type: Number,
                required: true,
            },
            image:{
                type:String    
            },
            subTotal: { // Thành tiền (price * quantity)
                type: Number,
                required: true,
            },
        },
    ],
    totalAmount: { // Tổng tiền của đơn hàng
        type: Number,
        required: true,
    },
    status: { // Trạng thái đơn hàng (Pending, Shipped, Completed, etc.)
        type: String,
        default: 'PENDING',
    },
    createdAt: { // Ngày tạo đơn hàng
        type: Date,
        default: Date.now,
    },
});

module.exports.Order = mongoose.model('Order', orderSchema);
