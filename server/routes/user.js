const { User } = require('../models/user');
const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken");

// Đăng ký (signup)
router.post(`/signup`, async (req, res) => {
    const { name, phone, email, password, isAdmin } = req.body;

    // Kiểm tra xem các trường có bị thiếu không
    if (!name || !phone || !email || !password) {
        return res.status(400).json({ msg: "Vui lòng điền đầy đủ các trường thông tin yêu cầu" });
    }

    try {
        const existingUser = await User.findOne({ email: email });

        if (existingUser) {
            return res.status(400).json({ msg: "Người dùng đã tồn tại" });
        }

        // Mã hóa mật khẩu
        const hashPassword = await bcrypt.hash(password, 12);

        // Tạo người dùng mới
        const result = await User.create({
            name: name,
            phone: phone,
            email: email,
            password: hashPassword,
            isAdmin:isAdmin
        });

        // Tạo JWT token
        const token = jwt.sign({ email: result.email, id: result._id }, process.env.JSON_WEB_TOKEN_SECRET_KEY, { expiresIn: '1h' });

        // Trả về thông tin người dùng và token
        res.status(200).json({
            user: result,
            token: token
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: "Có lỗi xảy ra, vui lòng thử lại sau" });
    }
});

// Đăng nhập (signin)
router.post(`/signin`, async (req, res) => {
    const { email, password } = req.body;

    // Kiểm tra xem các trường có bị thiếu không
    if (!email || !password) {
        return res.status(400).json({ msg: "Vui lòng điền đầy đủ email và mật khẩu" });
    }

    try {
        // Tìm người dùng trong cơ sở dữ liệu
        const user = await User.findOne({ email: email });

        if (!user) {
            return res.status(400).json({ msg: "Email hoặc mật khẩu không đúng" });
        }

        // Kiểm tra mật khẩu có đúng không
        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return res.status(400).json({ msg: "Email hoặc mật khẩu không đúng" });
        }

        // Tạo JWT token
        const token = jwt.sign({ email: user.email, id: user._id }, process.env.JSON_WEB_TOKEN_SECRET_KEY, { expiresIn: '1h' });

        // Trả về thông tin người dùng và token
        res.status(200).json({
            user: user,
            token: token
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: "Có lỗi xảy ra, vui lòng thử lại sau" });
    }
});

router.get('/',async (req,res) =>{
    const userList = await User.find();
    if(!userList){
        res.status(500).json({success:false})
    }
    res.send(userList)
});
// Truy vấn người dùng theo id
router.get('/:id', async (req, res) => {
    const userId = req.params.id;

    try {
        // Tìm người dùng trong cơ sở dữ liệu
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({ msg: "Người dùng không tồn tại" });
        }

        // Trả về thông tin người dùng
        res.status(200).json({ user });
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: "Có lỗi xảy ra, vui lòng thử lại sau" });
    }
});

// Xóa người dùng theo id
router.delete('/:id', async (req, res) => {
    const userId = req.params.id;

    try {
        // Tìm và xóa người dùng trong cơ sở dữ liệu
        const user = await User.findByIdAndDelete(userId);

        if (!user) {
            return res.status(404).json({ msg: "Người dùng không tồn tại" });
        }

        // Trả về thông báo thành công
        res.status(200).json({ msg: "Người dùng đã bị xóa thành công" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: "Có lỗi xảy ra, vui lòng thử lại sau" });
    }
});

// Đếm số lượng người dùng
router.get(`/get/count`, async (req, res) => {
    try {
        // Đếm số lượng người dùng trong cơ sở dữ liệu
        const userCount = await User.countDocuments();

        if (!userCount) {
            return res.status(500).json({ success: false, msg: "Không thể đếm số lượng người dùng" });
        }

        // Trả về số lượng người dùng
        res.status(200).json({ userCount: userCount });
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: "Có lỗi xảy ra, vui lòng thử lại sau" });
    }
});

// Sửa thông tin người dùng theo id
router.put('/:id', async (req, res) => {
    const userId = req.params.id;
    const { name, phone, email, password } = req.body;

    try {
        // Tìm người dùng theo id và cập nhật thông tin
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({ msg: "Người dùng không tồn tại" });
        }

        // Cập nhật các trường thông tin nếu có
        if (name) user.name = name;
        if (phone) user.phone = phone;
        if (email) user.email = email;
        if (password) {
            // Mã hóa mật khẩu nếu có thay đổi
            user.password = await bcrypt.hash(password, 12);
        }

        // Lưu lại thay đổi
        const updatedUser = await user.save();

        // Trả về thông tin người dùng đã cập nhật
        res.status(200).json({ user: updatedUser });
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: "Có lỗi xảy ra, vui lòng thử lại sau" });
    }
});


module.exports = router;
