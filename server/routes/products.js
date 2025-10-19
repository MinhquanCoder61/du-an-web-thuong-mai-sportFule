const { Category } = require('../models/category');
const { Product } = require('../models/product');
const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');

var imagesArr = [];

// Cấu hình Multer để lưu ảnh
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

// Route tạo sản phẩm mới kèm theo ảnh
router.post('/create', upload.array("images", 10), async (req, res) => {
    console.log("Request Body:", req.body); // Kiểm tra dữ liệu gửi lên
    console.log("Uploaded Files:", req.files); // Kiểm tra các tệp tin đã được tải lên
    const category = await Category.findById(req.body.category);
    if (!category) {
        return res.status(404).send("invalid Category");
    }
    try {
        const newProduct = new Product({
            name: req.body.name,
            description: req.body.description,
            images: imagesArr,
            brand: req.body.brand || '',
            price: req.body.price || 0,
            oldprice: req.body.oldprice || 0,
            catName: req.body.catName,
            subCatId: req.body.subCatId,
            category: req.body.category,
            subCat: req.body.subCat,
            countInStock: req.body.countInStock,
            rating: req.body.rating || 0,
            isFeatured: req.body.isFeatured || false,
            discount: req.body.discount,
            productWeight: req.body.productWeight,
            productFlavor: req.body.productFlavor

        });

        await newProduct.save();
        res.status(201).json(newProduct);
    } catch (error) {
        console.error("Error creating product:", error);
        res.status(400).json({ message: "Error creating product", error: error.message });
    }
});

router.post(`/relatedProducts`, async (req, res) => {
    const newProduct = new Product({
        name: req.body.name,
        description: req.body.description,
        images: imagesArr,
        brand: req.body.brand || '',
        price: req.body.price || 0,
        oldprice: req.body.oldprice || 0,
        catName: req.body.catName,
        subCatId: req.body.subCatId,
        category: req.body.category,
        subCat: req.body.subCat,
        countInStock: req.body.countInStock,
        rating: req.body.rating || 0,
        isFeatured: req.body.isFeatured || false,
        discount: req.body.discount,
        productWeight: req.body.productWeight,
        productFlavor: req.body.productFlavor

    });

    await newProduct.save();
    res.status(201).json(newProduct);
});
// Route lấy danh sách sản phẩm
router.get(`/`, async (req, res) => {
    let page = parseInt(req.query.page) || 1;
    const perPage = parseInt(req.query.perPage) || 10;

    try {
        const filter = {};

        // Lọc theo tên danh mục
        if (req.query.catName) {
            const catName = decodeURIComponent(req.query.catName);
            filter.catName = catName;
        }

        // Lọc theo ID danh mục con
        if (req.query.subCatId) {
            const subCatId = decodeURIComponent(req.query.subCatId);
            filter.subCatId = subCatId;
        }

        // Lọc theo khoảng giá
        if (req.query.minPrice !== undefined || req.query.maxPrice !== undefined) {
            const minPrice = parseInt(req.query.minPrice) || 0; // Giá trị mặc định là 0
            const maxPrice = parseInt(req.query.maxPrice) || Number.MAX_SAFE_INTEGER; // Giá trị mặc định là rất lớn

            if (minPrice <= maxPrice) {
                filter.price = {
                    $gte: minPrice, // Lớn hơn hoặc bằng minPrice
                    $lte: maxPrice, // Nhỏ hơn hoặc bằng maxPrice
                };
            } else {
                return res.status(400).json({ error: "minPrice must be less than or equal to maxPrice." });
            }
        }

        // lọc theo rating
        if (req.query.rating) {
            const minRating = parseFloat(req.query.rating);
            filter.rating = minRating; // Rating lớn hơn hoặc bằng
        }

        // Tổng số sản phẩm
        const totalPosts = await Product.countDocuments(filter);
        const totalPages = Math.ceil(totalPosts / perPage);

        // Kiểm tra trang hợp lệ
        if (page > totalPages && totalPages > 0) {
            page = totalPages;
        }

        // Lấy danh sách sản phẩm
        const productList = await Product.find(filter)
            .skip((page - 1) * perPage)
            .limit(perPage)
            .populate("category subCat")
            .exec();

        // Trả về kết quả
        res.json({
            productList,
            totalPages,
            currentPage: page,
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});



router.get(`/featured`, async (req, res) => {
    try {
        const productList = await Product.find({ isFeatured: true }).populate("category subCat");

        if (productList.length === 0) {
            return res.status(404).json({
                message: "No featured products found."
            });
        }

        res.json({
            productList,
            message: "Featured products retrieved successfully."
        });
    } catch (err) {
        console.error("Error fetching featured products:", err);
        res.status(500).json({
            message: "An error occurred while fetching featured products.",
            error: err.message
        });
    }
});

// Route lấy sản phẩm theo id
router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id).populate('category');
        if (!product) {
            return res.status(404).send("Sản phẩm không tồn tại");
        }
        res.json(product);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// Route sửa sản phẩm
router.put(`/:id`, upload.array("images"), async (req, res) => {
    try {
        let product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).send("Không tìm thấy sản phẩm");
        }

        let imgurl = product.images;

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

        product = await Product.findByIdAndUpdate(req.params.id, {
            name: req.body.name,
            subCat: req.body.subCat,
            description: req.body.description,
            images: imgurl, // Lưu đường dẫn tệp tin
            brand: req.body.brand || '',
            price: req.body.price || 0,
            oldprice: req.body.oldprice || 0,
            catName: req.body.catName,
            subCatId: req.body.subCatId,
            category: req.body.category,
            countInStock: req.body.countInStock,
            rating: req.body.rating || 0,
            isFeatured: req.body.isFeatured || false,
        }, { new: true });

        res.status(200).json({ message: "Sửa sản phẩm thành công", product });
    } catch (err) {
        res.status(500).json({ error: err.message, success: false });
    }
});

// Route xóa sản phẩm
// Route xóa sản phẩm
router.delete('/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).send("Không tìm thấy sản phẩm");
        }

        const images = product.images;

        // Kiểm tra nếu có ảnh để xóa
        if (images.length > 0) {
            for (let image of images) {
                // Xóa từng ảnh trong thư mục uploads
                const imagePath = path.join(__dirname, '../uploads', image); // Đảm bảo đường dẫn chính xác
                if (fs.existsSync(imagePath)) {
                    fs.unlinkSync(imagePath); // Xóa file
                }
            }
        }

        // Xóa sản phẩm khỏi cơ sở dữ liệu
        await Product.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Sản phẩm và ảnh đã được xóa thành công" });
    } catch (err) {
        console.error("Error deleting product:", err);
        res.status(500).json({ error: err.message, success: false });
    }
});


module.exports = router;