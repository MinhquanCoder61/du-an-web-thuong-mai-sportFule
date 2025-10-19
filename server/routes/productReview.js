
const { ProductReviews } = require('../models/productReview');
const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Route lấy danh sách sản phẩm
router.get(`/`, async (req, res) => {
    let reviews = [];
    try {
        if (req.query.productId !== undefined && req.query.productId !== null && req.query.productId !== "") {
            reviews = await ProductReviews.find({ productId: req.query.productId });
        } else {
            reviews = await ProductReviews.find();
        }
        if (!reviews) {
            res.status(500).json({ success: false })
        }
        return res.status(200).json(reviews);
    } catch (error) {
        res.status(500).json({ success: false })
    }

});





// Route lấy sản phẩm theo id
router.get('/:id', async (req, res) => {
    const review = await ProductReviews.findById(req.params.id);
    if (!review) {
        res.status(500).json({ message: 'Không tìm thấy bài đánh giá với ID' })
    }
    return res.status(200).send(review);
});


router.post('/add', async (req, res) => {
    let review = new ProductReviews({
        productId: req.body.productId,
        customerName: req.body.customerName,
        customerId: req.body.customerId,
        review: req.body.review,
        customerRating: req.body.customerRating,
    
    });
    if(!review) {
        res.status(500).json({
            error:err,
            success: false
        })
    }
    review = await review.save();

    res.status(201).json(review)
});

// Route sửa sản phẩm
router.put(`/:id`, async (req, res) => {

});

// Route xóa sản phẩm
// Route xóa sản phẩm
router.delete('/:id', async (req, res) => {

});


module.exports = router;