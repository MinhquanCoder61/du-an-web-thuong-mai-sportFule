const { Order } = require('../models/order');
const express = require('express');
const router = express.Router();

// Tạo đơn hàng mới
router.post('/create', async (req, res) => {
    try {
        const { customerName, createdAt,userId, address, email, phoneNumber, orderItems } = req.body;

        if (!customerName || !userId || !address || !email || !phoneNumber || !orderItems || orderItems.length === 0) {
            return res.status(400).json({ success: false, message: "Thông tin không đầy đủ" });
        }
        const orderDate = createdAt ? new Date(createdAt) : new Date();
        if (isNaN(orderDate.getTime())) {
            return res.status(400).json({ success: false, message: "Ngày tạo không hợp lệ" });
        }
        const newOrder = new Order({
            userId,
            customerName,
            address,
            email,
            phoneNumber,
            orderItems,
            totalAmount: orderItems.reduce((total, item) => total + item.subTotal, 0),
            createdAt:orderDate
        });

        await newOrder.save();

        return res.status(201).json({ success: true, message: "Tạo đơn hàng thành công", order: newOrder });
    } catch (err) {
        return res.status(500).json({ success: false, message: "Lỗi server", error: err.message });
    }
});


// Lấy danh sách đơn hàng (có phân trang)
router.get('/', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const perPage = parseInt(req.query.perPage) || 5;
        const userId = req.query.userId; // Lấy userId từ query params

        const filter = userId ? { userId } : {}; // Lọc theo userId nếu có

        const totalOrders = await Order.countDocuments(filter);
        const totalPages = Math.ceil(totalOrders / perPage);

        if (page > totalPages && totalPages > 0) {
            return res.status(404).json({ message: 'Page not found' });
        }

        const orderList = await Order.find(filter)
            .skip((page - 1) * perPage)
            .limit(perPage)
            .exec();

        res.status(200).json({
            success: true,
            orders: orderList,
            totalPages,
            currentPage: page,
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch orders',
            error: err.message,
        });
    }
});


// Lấy chi tiết đơn hàng theo ID
router.get('/:id', async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        res.status(200).json({ success: true, data: order });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch order',
            error: err.message,
        });
    }
});

// Xóa đơn hàng theo ID
router.delete('/:id', async (req, res) => {
    try {
        const deletedOrder = await Order.findByIdAndDelete(req.params.id);

        if (!deletedOrder) {
            return res.status(404).json({ message: 'Order not found' });
        }

        res.status(200).json({
            success: true,
            message: 'Order deleted successfully',
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Failed to delete order',
            error: err.message,
        });
    }
});

// Cập nhật đơn hàng
router.put('/:id', async (req, res) => {
    try {
        const {
            customerName,
            phoneNumber,
            email,
            address,
            orderItems,
            totalAmount,
            status,
        } = req.body;

        const updatedOrder = await Order.findByIdAndUpdate(
            req.params.id,
            {
                customerName,
                phoneNumber,
                email,
                address,
                orderItems,
                totalAmount,
                status,
            },
            { new: true }
        );

        if (!updatedOrder) {
            return res.status(404).json({ message: 'Order not found' });
        }

        res.status(200).json({
            success: true,
            message: 'Order updated successfully',
            data: updatedOrder,
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Failed to update order',
            error: err.message,
        });
    }
});

module.exports = router;
