import Dialog from '@mui/material/Dialog';
import Button from '@mui/material/Button';
import Rating from '@mui/material/Rating';

import { IoHeartOutline, IoCloseSharp, IoCart } from "react-icons/io5";
import { MdCompareArrows } from "react-icons/md";

import { useContext, useEffect, useState } from 'react';
import { Mycontext } from '../../App';
import ProductZoom from '../ProductZoom';
import QuantityBox from '../QuantityBox';
import { useParams } from 'react-router-dom';
import { fetchDataFromApi, postData } from '../../utils/api';

const ProductModal = (props) => {
    const [productQuantity, setProductQuantity] = useState({})
    const [productData, setProductData] = useState([]);
    const context = useContext(Mycontext);
    const { id } = useParams();
    let [cartFields, setCartFields] = useState({});
    const handleClose = () => {
        context.setIsOpenProductModal({
            id: '',
            open: false
        });
    };
    useEffect(() => {
        window.scrollTo(0, 0);
        fetchDataFromApi(`/api/products/${id}`).then((res) => {
            if (res && Array.isArray(res.images)) {
                setProductData(res);
            } else {
                setProductData({}); // Gán giá trị mặc định nếu không có dữ liệu phù hợp
            }
        });
    }, [id]);

    const quantity = (val) => {
        setProductQuantity(val);
    };
    const handleAddToCart = (id) => {
        // Logic to add product to cart
        const user = JSON.parse(localStorage.getItem("user"));
        cartFields.productTitle = props?.data?.name
        cartFields.image = props?.data?.images[0]
        cartFields.rating = props?.data?.rating
        cartFields.price = props?.data?.price
        cartFields.quantity = productQuantity
        cartFields.subTotal = parseInt(props?.data?.price * productQuantity);
        cartFields.productId = id
        cartFields.userID = user?.id
        context.addToCart(cartFields);
    };
    const addToMyList = (id) => {
        const user = JSON.parse(localStorage.getItem("user"));
        if (!user) {
            alert("Bạn cần đăng nhập tài khoản");
            return;
        }
        const data = {
            productTitle: props.data?.name,
            image: props.data?.images[0],
            rating: props?.data?.rating,
            price: props?.data?.price,
            productId: id,
            userId: user?.id
        }
        postData(`/api/myList/add/`, data).then((res) => {
            if (res.status !== false) {
                alert("đã thêm sản phẩm vào mục yêu thích");
            } else {
                alert("sản phẩm đã có trong mục yêu thích ")
            }

        })


    };

    const selectedItem = () => {

    };
    return (
        <Dialog open={context.isOpenProductModal.open} onClose={handleClose} className="productModal" disableScrollLock>
            <Button className="close_" onClick={handleClose}><IoCloseSharp /></Button>
            <h4 className='mb-1 font-weight-bold pr-5'>{props?.data?.name}</h4>
            <div className='d-flex align-items-center'>
                <div className='d-flex align-items-center mr-4'>
                    <span>Brands:</span>
                    <span className='ml-2'><b>{props?.data?.brand}</b></span>
                </div>

                <Rating name="read-only" value={props?.data?.rating || 0} readOnly size="small" precision={0.5} />
            </div>

            <hr />
            <div className='row mt-2 productDetaileModal'>
                <div className='col-md-5'>
                    <ProductZoom images={props?.data?.images} discount={props?.data?.discount} />
                </div>

                <div className='col-md-7'>
                    <div className='d-flex info align-items-center'>
                        <span className='oldPrice lg mr-2'>{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(props?.data?.oldprice || 0)}</span>
                        <span className='netPrice text-danger lg'>{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(props?.data?.price || 0)}</span>
                    </div>
                    <span className='badge bg-success'>{props?.data?.countInStock ? "Còn hàng" : "Hết hàng"}</span>

                    <p className='mt-3'>{props?.data?.description || 'No description available'}</p>

                    <div className='d-flex align-items-center'>
                        <QuantityBox quantity={quantity} selectedItem={selectedItem} />
                        <Button className='btn-blue btn-lg btn-big btn-round ml-3' onClick={() => handleAddToCart(props?.data?._id)}><IoCart /> Add to cart</Button>
                    </div>

                    <div className='d-flex align-items-center mt-5 actions'>
                        <Button className='btn-round btn-sml' variant="outlined" onClick={() => addToMyList(props.data?._id)}><IoHeartOutline /> Yêu thích</Button>
                        <Button className='btn-round btn-sml ml-3' variant="outlined"><MdCompareArrows /> So sánh</Button>
                    </div>
                </div>
            </div>

        </Dialog>
    );
}

export default ProductModal;
