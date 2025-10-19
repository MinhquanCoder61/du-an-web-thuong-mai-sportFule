const { Cart } = require('../models/cart');
const express = require('express');
const router = express.Router();
const pLimit = require('p-limit');
const multer = require('multer');
const path = require('path');
const fs = require('fs');



router.post('/add', async (req, res) => {
    try {
        if (!req.body.userID) {
            return res.status(401).json({
                success: false,
                message: "Bạn cần phải đăng nhập để thêm sản phẩm vào danh sách yêu thích."
            });
        }
        const cartItem = await Cart.find({ productId: req.body.productId, userID: req.body.userID });

        if (cartItem.length === 0) {
            let cartList = new Cart({
                productTitle: req.body.productTitle,
                image: req.body.image,
                rating: req.body.rating,
                price: req.body.price,
                quantity: req.body.quantity,
                subTotal: req.body.subTotal,
                productId: req.body.productId,
                userID: req.body.userID,
            });

            cartList = await cartList.save();

            res.status(201).json({
                status: true,
                message: "Sản phẩm đã được thêm vào giỏ hàng",
                data: cartList
            });
        } else {
            res.status(200).json({
                status: false,
                message: "Sản phẩm đã có trong giỏ hàng"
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

        const cartList = await Cart.find(req.query)
        if (!cartList) {
            return res.status(500).json({ success: false, message: 'No categories found' });
        }
        return res.status(200).json(cartList)
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});



router.delete('/:id', async (req, res) => {
    try {
        const cartItem = await Cart.findByIdAndDelete(req.params.id);
        if (!cartItem) {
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

router.put('/:id', async (req, res) => {
    try {
  

   
        // Cập nhật danh mục
        const updatedCart = await Cart.findByIdAndUpdate(
            req.params.id,
            {
                productTitle: req.body.productTitle,
                image: req.body.image,
                rating: req.body.rating,
                price: req.body.price,
                quantity: req.body.quantity,
                subTotal: req.body.subTotal,
                productId: req.body.productId,
                userID: req.body.userID,
            },
            { new: true }
        );

        res.status(200).json({
            success: true,
            message: 'Danh mục đã được cập nhật thành công!',
            data: updatedCart,
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Có lỗi xảy ra khi cập nhật danh mục!',
            error: err.message,
        });
    }
});

router.get(`/count`, async (req, res) => {
    
        const cartItemsCount = await Cart.countDocuments();
        if(!cartItemsCount){
            res.status(500).json({success:false})
        }
        return res.status(200).json(cartItemsCount)
});

module.exports = router;
