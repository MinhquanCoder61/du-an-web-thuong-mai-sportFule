import { Link, useNavigate } from "react-router-dom";
import Rating from '@mui/material/Rating';
import QuantityBox from '../../Components/QuantityBox';
import { IoMdClose } from "react-icons/io";
import Button from '@mui/material/Button';
import { IoCart } from "react-icons/io5";
import { useContext, useEffect, useState } from "react";
import { Mycontext } from "../../App";
import { deleteData, fetchDataFromApi, putData } from "../../utils/api";
import { IoBagCheckOutline } from "react-icons/io5";
const Cart = () => {
    const [cartData, setCartData] = useState([]);
    const context = useContext(Mycontext);
    const [productQuantity, setProductQuantity] = useState();
    const [changeQuantity, setChangeQuantity] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    let [cartFields, setCartFields] = useState({});
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND',
        }).format(amount);
    };
    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("user"));
        fetchDataFromApi(`/api/cart?userID=${user?.id}`).then((res) => {
            console.log('Data fetched on load:', res);
            setCartData(res)

        });
    }, []);
    const quantity = (val) => {
        setProductQuantity(val);
        setChangeQuantity(val);
    };

    const selectedItem = (item, quantityVal) => {
        if (changeQuantity !== 0) {
            setIsLoading(true);
            const updatedCartFields = {
                ...item,
                quantity: quantityVal,
                subTotal: parseInt(item?.price * quantityVal),
            };

            putData(`/api/cart/${item._id}`, updatedCartFields).then((res) => {
                console.log('API Response:', res); // Xem phản hồi
                // Sau khi cập nhật, tải lại giỏ hàng từ server
                fetchDataFromApi(`/api/cart`).then((res) => {
                    setCartData(res);
                    setIsLoading(false);
                });
            });
        }
    };
    const removeItem = (id) => {
        deleteData(`/api/cart/${id}`).then((res) => {
            alert("xóa sản phẩm thành công")
            const user = JSON.parse(localStorage.getItem("user"));
            fetchDataFromApi(`/api/cart?userID=${user?.id}`).then((res) => {
                console.log('Data fetched on load:', res);
                setCartData(res)

            });

            context.getCartData();
        })
    }
    const navigate = useNavigate();
    const handleCheckout = () => {
        // Chuyển thông tin giỏ hàng qua state
        navigate("/checkout", { state: { cartData } });
        console.log(cartData)
    };
    return (
        <>

            <section className="section cartPage">
                <div className="container">
                    <h2 className="hd mb-2">Giỏ hàng của bạn</h2>
                    <p>Bạn có <b className="text-red">{cartData?.length}</b> sản phẩm trong giỏ hàng</p>
                    <div className="row">
                        <div className="col-md-9 pr-5">


                            <div className="table-responsive">
                                <table className="table table-striped">
                                    <thead>
                                        <tr>
                                            <th width="35%"> Sản phẩm</th>
                                            <th width="15%"> Đơn giá</th>
                                            <th width="25%"> Số lượng</th>
                                            <th width="15%"> Tổng phụ</th>
                                            <th width="10%">xóa </th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {cartData?.length !== 0 ? (
                                            cartData?.map((item, index) => (
                                                <tr key={index}>
                                                    <td width="35%">
                                                        <Link to={`/product/${item?.productId}`}>
                                                            <div className="d-flex align-items-center CartItemimgWrapper">
                                                                <div className="imgWrapper">
                                                                    <img
                                                                        src={`${context.baseUrl}uploads/${item?.image || 'default.jpg'}`}
                                                                        className="w-100"
                                                                    />
                                                                </div>
                                                                <div className="info px-3">
                                                                    <h6>{item?.productTitle?.substr(0, 50) + '...'}</h6>
                                                                    <Rating
                                                                        name="read-only"
                                                                        value={item?.rating || 0}
                                                                        precision={0.5}
                                                                        readOnly
                                                                    />
                                                                </div>
                                                            </div>
                                                        </Link>
                                                    </td>
                                                    <td width="15%">{formatCurrency(item?.price)}</td>
                                                    <td width="25%">
                                                        <QuantityBox
                                                            quantity={quantity}
                                                            item={item}
                                                            selectedItem={selectedItem}
                                                            value={item?.quantity}
                                                        />
                                                    </td>
                                                    <td width="15%">{formatCurrency(item?.subTotal)}</td>
                                                    <td width="10%">
                                                        <span
                                                            className="remove"
                                                            onClick={() => removeItem(item?._id)}
                                                        >
                                                            <IoMdClose />
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="5" className="text-center">
                                                    Giỏ hàng của bạn đang trống
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>


                                </table>
                            </div>
                        </div>
                        <div className="col-md-3">
                            <div className="card border p-3 cartDetails">
                                <h4>Tổng số tiền mặt hàng</h4>

                                <div className="d-flex align-items-center mb-3">
                                    <span>Tổng mặt hàng</span>
                                    <span className="ml-auto text-red font-weight-bold">
                                        {
                                            formatCurrency(
                                                cartData.length !== 0 && cartData.map(item => parseInt(item.price) * item.quantity).reduce((total, value) => total + value, 0))
                                        }
                                    </span>
                                </div>
                                <div className="d-flex align-items-center mb-3">
                                    <span>Vận chuyển</span>
                                    <span className="ml-auto  "><b>Free</b></span>
                                </div>

                                <div className="d-flex align-items-center mb-3">
                                    <span>Ước tính chi phí </span>
                                    <span className="ml-auto "><b>Đà nẵng</b></span>
                                </div>
                                <div className="d-flex align-items-center  font-weight-bold">
                                    <span>Tổng tiền</span>
                                    <span className="ml-auto text-red">
                                        {
                                            formatCurrency(
                                                cartData.length !== 0 && cartData.map(item => parseInt(item.price) * item.quantity).reduce((total, value) => total + value, 0))
                                        }
                                    </span>
                                </div>
                                <br />
                                 
                                    <Button className='btn-blue btn-lg btn-big'   onClick={handleCheckout}><IoBagCheckOutline />&nbsp;Thanh toán</Button>
                               
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {isLoading === true && <div className="loading"></div>}

        </>
    )
}
export default Cart