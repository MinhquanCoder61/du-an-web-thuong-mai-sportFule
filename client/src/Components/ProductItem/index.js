import Button from '@mui/material/Button';
import Rating from '@mui/material/Rating';
import { IoHeartOutline } from "react-icons/io5";
import { BsArrowsFullscreen } from "react-icons/bs";
import { useContext } from 'react';
import { Mycontext } from '../../App';
import { Link } from 'react-router-dom';
import { postData } from '../../utils/api';

const ProductItem = (props) => {
    const context = useContext(Mycontext);

    const viewProductDetails = (id) => {
        if (id) {
            context.setIsOpenProductModal({
                id: id,
                open: true
            });
        } else {
            console.error("Invalid product ID");
        }
    };

    const addToMyList = (id) => {
        const user = JSON.parse(localStorage.getItem("user"));
        if (!user) {
            alert("Bạn cần đăng nhập tài khoản");
            return;
        }
        const data = {
            productTitle: props.item?.name,
            image: props.item?.images[0],
            rating: props?.item?.rating,
            price: props?.item?.price,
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
    return (
        <div className={`productItem ${props.itemView}`} >
            <div className="imgWrapper">
                <Link to={`/product/${props.item?._id || ''}`}>
                    <img
                        src={`${context.baseUrl}uploads/${props.item?.images?.[0] || 'default.jpg'}`}
                        className="w-100"
                        alt={props.item?.name || 'Product'}
                    />
                </Link>
                {props.item?.discount && (
                    <span className="badge badge-primary">{props.item?.discount}%</span>
                )}

                <div className="actions">
                    <Button onClick={() => viewProductDetails(props.item?._id)}>
                        <BsArrowsFullscreen />
                    </Button>
                    <Button onClick={() => addToMyList(props.item?._id)}>
                        <IoHeartOutline style={{ fontSize: '20px' }} />
                    </Button>
                </div>
            </div>


            <div className="info">
                <h4>{props.item?.name?.substr(0, 30) + '...' || 'Unknown Product'}</h4>
                <span className="text-success d-block">Còn hàng</span>
                <Rating
                    className="mt-2 mb-2"
                    name="read-only"
                    value={props.item?.rating || 0}
                    readOnly
                    size="small"
                    precision={0.5}
                />

                <div className="d-flex">
                    <span className="oldPrice text-muted" style={{ textDecoration: 'line-through', marginRight: '10px' }}>
                        {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(props.item?.oldprice || 0)}
                    </span>
                    <span className="netPrice text-danger">
                        {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(props.item?.price || 0)}
                    </span>
                </div>
            </div>

        </div>
    );
};

export default ProductItem;
