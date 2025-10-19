const { subCategory } = require('../models/subcat'); // Đúng theo cách bạn xuất model
const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const perPage = 5;
        const totalPosts = await subCategory.countDocuments();
        const totalPages = Math.ceil(totalPosts / perPage);

        if (page > totalPages) {
            return res.status(404).json({ message: "Page not found" })
        }
        const subCat = await subCategory.find().populate("category")
            .skip((page - 1) * perPage)
            .limit(perPage)
            .exec();
        if (!subCat || subCat.length === 0) {
            return res.status(404).json({ success: false, message: 'No categories found' });
        }
        return res.status(200).json({
            "SubCategoryList": subCat,
            "totalPages": totalPages,
            "page": page
        })
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});


router.get('/:id', async (req, res) => {
    const subCat = await subCategory.findById(req.params.id).populate("category");

    if (!subCat) {
        res.status(500).json({ message: 'Danh mục con với ID đã cho không được tìm thấy' })
    }
    return res.status(200).send(subCat);
});

router.post('/create', async (req, res) => {
    try {
        console.log('Request body:', req.body);

        let subCat = new subCategory({
            category: req.body.category,
            subCat: req.body.subCat,
        });
        subCat = await subCat.save();
        res.status(201).json(subCat);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({
            success: false,
            message: 'Failed to create category',
            error: err.message,
        });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const subCat = await subCategory.findByIdAndDelete(req.params.id);
        if (!subCat) {
            return res.status(404).json({
                message: 'Không tìm thấy danh mục với ID đã cung cấp',
                success: false,
            });
        }
        return res.status(200).json({
            success: true,
            message: 'Danh mục con đã được xóa!',
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: 'Có lỗi xảy ra khi xóa danh mục con',
            error: err.message,
        });
    }
});
router.put('/:id', async (req, res) => {
    try {
        // Kiểm tra danh mục có tồn tại không
        const subCat = await subCategory.findById(req.params.id);
        if (!subCat) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy danh mục với ID đã cung cấp',
            });
        }





        // Cập nhật danh mục
        const updatedSubCategory = await subCategory.findByIdAndUpdate(
            req.params.id,
            {
                category: req.body.category,
                subCat: req.body.subCat,

            },
            { new: true }
        );

        res.status(200).json({
            success: true,
            message: 'Danh mục đã được cập nhật thành công!',
            data: updatedSubCategory,
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Có lỗi xảy ra khi cập nhật danh mục!',
            error: err.message,
        });
    }
});

module.exports = router;
