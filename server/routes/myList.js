const { MyList } = require('../models/myList');
const express = require('express');
const router = express.Router();
const pLimit = require('p-limit');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
router.post('/add', async (req, res) => {
    try {
        // Kiểm tra nếu không có userId trong yêu cầu
        if (!req.body.userId) {
            return res.status(401).json({
                success: false,
                message: "Bạn cần phải đăng nhập để thêm sản phẩm vào danh sách yêu thích."
            });
        }

        const item = await MyList.findOne({ productId: req.body.productId, userId: req.body.userId });

        if (!item) {
            let myList = new MyList({
                productTitle: req.body.productTitle,
                image: req.body.image,
                rating: req.body.rating,
                price: req.body.price,
                productId: req.body.productId,
                userId: req.body.userId,
            });

            myList = await myList.save();

            res.status(201).json({
                status: true,
                message: "Sản phẩm đã được thêm vào danh sách yêu thích",
                data: myList
            });
        } else {
            res.status(200).json({
                status: false,
                message: "Sản phẩm đã có trong danh sách yêu thích"
            });
        }
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Có lỗi xảy ra trong quá trình xử lý',
            error: err.message,
        });
    }
});



router.get('/', async (req, res) => {
    try {

        const myList = await MyList.find(req.query)
        if (!myList) {
            return res.status(500).json({ success: false, message: 'No myList found' });
        }
        return res.status(200).json(myList)
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});



router.delete('/:id', async (req, res) => {
    try {
        const item = await MyList.findByIdAndDelete(req.params.id);
        if (!item) {
            return res.status(404).json({
                message: 'Không tìm thấy danh mục với ID đã cung cấp',
                success: false,
            });
        }

        // Lấy thông tin ảnh từ đối tượng đã xóa


        // Kiểm tra nếu có ảnh để xóa

        return res.status(200).json({
            success: true,
            message: 'Danh mục đã được xóa!',
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: 'Có lỗi xảy ra khi xóa danh mục',
            error: err.message,
        });
    }
});


// Tạo category mới


router.get(`/count`, async (req, res) => {

    const cartItemsCount = await Cart.countDocuments();
    if (!cartItemsCount) {
        res.status(500).json({ success: false })
    }
    return res.status(200).json(cartItemsCount)
});

module.exports = router;
