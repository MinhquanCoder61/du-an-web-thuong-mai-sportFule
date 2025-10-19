const { Category } = require('../models/category');
const express = require('express');
const router = express.Router();
const pLimit = require('p-limit');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "./uploads"); // Đảm bảo thư mục uploads tồn tại và có quyền ghi
    },
    filename: function (req, file, cb) {
        cb(null, `${Date.now()}_${file.originalname}`);
    }
});

const upload = multer({ storage: storage });

// Route upload nhiều ảnh
router.post(`/upload`, upload.array("images"), async (req, res) => {
    imagesArr = [];
    const files = req.files;
    for (let i = 0; i < files.length; i++) {
        imagesArr.push(files[i].filename);
    }
    console.log(imagesArr);
    res.json(imagesArr);
});

router.post('/create', upload.array("images"), async (req, res) => {
   
    const limit = pLimit(2);
    console.log("Request Body:", req.body); // Kiểm tra dữ liệu gửi lên
    console.log("Uploaded Files:", req.files); // Kiểm tra các tệp tin đã được tải lên
    try {
        // Tải ảnh lên Cloudinary


        // Tạo đối tượng category
        let category = new Category({
            name: req.body.name,
            images: imagesArr,
            color: req.body.color,
        });

        // Lưu vào cơ sở dữ liệu
        category = await category.save();

        // Phản hồi thành công
        res.status(201).json(category);
    } catch (err) {
        // Phản hồi lỗi
        res.status(500).json({
            success: false,
            message: 'Failed to create category',
            error: err.message,
        });
    }
});
// Lấy danh sách category
router.get('/', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const perPage = 5;
        const totalPosts = await Category.countDocuments();
        const totalPages = Math.ceil(totalPosts / perPage);

        if (page > totalPages) {
            return res.status(404).json({ message: "Page not found" })
        }

        const categoryList = await Category.find()
            .skip((page - 1) * perPage)
            .limit(perPage)
            .exec();




            if (!categoryList) {
                return res.status(500).json({ success: false, message: 'No categories found' });
            }
        return res.status(200).json({
            "categoryList": categoryList,
            "totalPages": totalPages,
            "page": page
        })
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

router.get('/:id', async (req, res) => {
    const category = await Category.findById(req.params.id);

    if (!category) {
        res.status(500).json({ message: 'Danh mục với ID đã cho không được tìm thấy' })
    }
    return res.status(200).send(category);
});

router.delete('/:id', async (req, res) => {
    try {
        const deletedUser = await Category.findByIdAndDelete(req.params.id);
        if (!deletedUser) {
            return res.status(404).json({
                message: 'Không tìm thấy danh mục với ID đã cung cấp',
                success: false,
            });
        }

        // Lấy thông tin ảnh từ đối tượng đã xóa
        const images = deletedUser.images;

        // Kiểm tra nếu có ảnh để xóa
        if (images && Array.isArray(images) && images.length > 0) {
            for (let image of images) {
                const imagePath = path.join(__dirname, '../uploads', image); // Đảm bảo đường dẫn chính xác
                if (fs.existsSync(imagePath)) {
                    fs.unlinkSync(imagePath); // Xóa file
                    console.log(`Đã xóa ảnh: ${imagePath}`);
                } else {
                    console.log(`Không tìm thấy ảnh: ${imagePath}`);
                }
            }
        }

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

router.put('/:id', upload.array('images'), async (req, res) => {
    try {
        // Kiểm tra danh mục có tồn tại không
        const existingCategory = await Category.findById(req.params.id);
        if (!existingCategory) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy danh mục với ID đã cung cấp',
            });
        }

        let imgurl = existingCategory.images;

        // Nếu có ảnh mới, xử lý và lưu ảnh
        if (req.files && req.files.length > 0) {
            // Xóa ảnh cũ khỏi server
            if (Array.isArray(imgurl) && imgurl.length > 0) {
                imgurl.forEach((image) => {
                    const imagePath = path.join(__dirname, '../uploads', image);
                    if (fs.existsSync(imagePath)) {
                        fs.unlinkSync(imagePath);
                    }
                });
            }

            // Lưu ảnh mới
            imgurl = req.files.map((file) => file.filename);
        }

        // Cập nhật danh mục
        const updatedCategory = await Category.findByIdAndUpdate(
            req.params.id,
            {
                name: req.body.name,
             
                color: req.body.color,
                images: imgurl,
            },
            { new: true }
        );

        res.status(200).json({
            success: true,
            message: 'Danh mục đã được cập nhật thành công!',
            data: updatedCategory,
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
