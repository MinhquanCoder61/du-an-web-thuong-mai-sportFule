import React, { useEffect, useState } from 'react';
import { Button, TextField } from '@mui/material';
import { IoBagCheckOutline } from 'react-icons/io5';
import { useLocation, useNavigate } from 'react-router-dom';
import { postData } from '../../utils/api';
const Checkout = () => {
    const [formFields, setFormFields] = useState({
        fullname: "",
        address: "",
        email: "",
        phoneNumber: ""
    });
    const [user, setUser] = useState(null); 
    const location = useLocation();

    const cartData = location.state?.cartData || []; // Nhận dữ liệu giỏ hàng
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND',
        }).format(amount);
    };

    useEffect(() => {
        // Lấy dữ liệu user từ localStorage
        const storedUser = JSON.parse(localStorage.getItem("user"));
        if (storedUser) {
            setUser(storedUser);
            setFormFields((prevFields) => ({
                ...prevFields,
                email: storedUser.email || '',
            }));
        }
    }, []);

    const onChangeInput = (e) => {
        const { name, value } = e.target;
        setFormFields((prevFields) => ({
            ...prevFields,
            [name]: value,
        }));
    };
    const navigate = useNavigate();
    const checkout = (e) => {
        e.preventDefault();
        const { fullname, address, email, phoneNumber } = formFields;

        if (!fullname || !address || !email || !phoneNumber) {
            alert("Vui lòng điền đầy đủ thông tin.");
            return;
        }

        const user = JSON.parse(localStorage.getItem("user"));
        const payload = {
            customerName: formFields.fullname,
            phoneNumber: formFields.phoneNumber,
            address: formFields.address,
            email: user.email,
            userId: user.id,
            orderItems: cartData,
            createdAt: new Date()
        };

        postData(`/api/order/create`, payload)
            .then(res => {
                if (res.success) {
                    // Xóa giỏ hàng
                    localStorage.removeItem("cartData"); // Nếu giỏ hàng lưu trong localStorage
                    // Nếu sử dụng state để lưu giỏ hàng

                    // Chuyển hướng về trang chủ
                    alert("Đặt hàng thành công!");
                    navigate('/orders') // Điều hướng về trang chủ
                } else {
                    alert("Đặt hàng thất bại: " + res.message);
                }
            })
            .catch(err => {
                console.error("Lỗi khi tạo đơn hàng:", err);
                alert("Có lỗi xảy ra. Vui lòng thử lại.");
            });
    };


    return (
        <section className='section'>
            <div className='container'>
                <form className='checkoutForm'>
                    <div className='row'>
                        <div className='col-md-8'>
                            <h2 className='hd'>Chi tiết thanh toán</h2>
                            <div className='row mt-3'>
                                <div className='col-md-6'>
                                    <div className='form-group'>
                                        <TextField id="outlined-basic" label="Họ và tên" variant="outlined" size='small' className='w-100' name="fullname" onChange={onChangeInput} />
                                    </div>
                                </div>
                                <div className='col-md-6'>
                                    <div className='form-group'>
                                        <TextField
                                            id="outlined-basic"
                                            label="Email"
                                            variant="outlined"
                                            size='small'
                                            className='w-100'
                                            name="email"
                                            value={formFields.email}
                                            onChange={onChangeInput}
                                        />
                                    </div>
                                </div>

                            </div>
                            <h5>Địa chỉ</h5>
                            <div className='row'>
                                <div className='col-md-6'>
                                    <div className='form-group'>
                                        <TextField label="Địa chỉ" variant='outlined' className='w-100' name="address" onChange={onChangeInput} />
                                    </div>
                                </div>
                                <div className='col-md-6'>
                                    <div className='form-group'>
                                        <TextField label="Số điện thoại" variant='outlined' className='w-100'
                                            name="phoneNumber" onChange={onChangeInput} />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='col-md-4'>
                            <div className='card orderInfo'>
                                <h4 className='hd'>Đơn hàng của bạn</h4>
                                <div className='table-responsive mt-3'>
                                    <table className='table table-borderless'>
                                        <thead>
                                            <tr>
                                                <th>Sản phẩm</th>
                                                <th>Tổng tiền</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {cartData.map((item, index) => (
                                                <tr key={index}>
                                                    <td>
                                                        {item?.productTitle?.substr(0, 20) + '...'}
                                                        <b> x{item.quantity}</b>
                                                    </td>
                                                    <td>{formatCurrency(item.subTotal)}</td>
                                                </tr>
                                            ))}
                                            <tr>
                                                <td><b>Tổng cộng</b></td>
                                                <td>{formatCurrency(cartData.reduce((total, item) => total + item.subTotal, 0))}</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                                <Button className='btn-blue btn-lg btn-big' onClick={checkout}><IoBagCheckOutline />&nbsp;Thanh toán</Button>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </section>
    )
}
export default Checkout;