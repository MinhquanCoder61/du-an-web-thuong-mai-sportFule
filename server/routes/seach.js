const { Product } = require('../models/product');
const express = require('express');
const diacritics = require('diacritics');
const router = express.Router();

// Hàm loại bỏ dấu và ký tự đặc biệt khỏi chuỗi
const sanitizeQuery = (query) => {
    const noDiacritics = diacritics.remove(query); // Loại bỏ dấu tiếng Việt
    return noDiacritics.replace(/[^\w\s]/gi, ''); // Loại bỏ ký tự đặc biệt
};

router.get('/', async (req, res) => {
    try {
        const query = req.query.q;
        if (!query || query.length < 1) {
            return res.status(400).json({ msg: 'Query must contain at least 1 character' });
        }

        const sanitizedQuery = sanitizeQuery(query);

        // Biểu thức regex: Chứa ký tự đầu vào
        const regex = new RegExp(sanitizedQuery, 'i'); // 'i' là không phân biệt chữ hoa, thường

        const items = await Product.find({
            $or: [
                { name: { $regex: regex } },
                { brand: { $regex: regex } },
                { catName: { $regex: regex } },
            ],
        });

        if (items.length === 0) {
            return res.status(404).json({ msg: 'Không tìm thấy sản phẩm phù hợp' });
        }

        res.json(items);
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: 'Lỗi server', error: process.env.NODE_ENV === 'development' ? err.message : undefined });
    }
});

module.exports = router;
