import ProductZoom from "../../Components/ProductZoom";
import Rating from '@mui/material/Rating';
import QuantityBox from "../../Components/QuantityBox";
import Button from '@mui/material/Button';
import { FaCartArrowDown } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { MdCompareArrows } from "react-icons/md";
import Tooltip from '@mui/material/Tooltip';
import { useContext, useEffect, useState } from "react";
import RelatedProducts from "./RelatedProducts";
import { useParams } from "react-router-dom";
import { fetchDataFromApi, postData } from "../../utils/api";
import { Mycontext } from "../../App";
import { CircularProgress } from "@mui/material";

const ProductDetails = (props) => {
    const [activeTabs, setActiveTabs] = useState(0);
    const { id } = useParams();
    const [productData, setProductData] = useState(null);
    const [relatedProductData, setRelatedProductData] = useState([]);

    const [productQuantity, setProductQuantity] = useState({})
    let [cartFields, setCartFields] = useState({});
    const [rating, setRating] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [reviewsData, setreviewsData] = useState([]);
    const [reviews, setReviews] = useState({
        productId: "",
        customerName: "",
        customerId: "",
        review: "",
        customerRating: 0,
    });
    useEffect(() => {
        window.scrollTo(0, 0);
        fetchDataFromApi(`/api/products/${id}`).then((res) => {
            setProductData(res);
            fetchDataFromApi(`/api/products?subCatId=${res?.subCatId}`).then((res) => {
                const filteredData = res?.productList?.filter(item => item._id !== id);
                setRelatedProductData(filteredData);
            })

        })
        fetchDataFromApi(`/api/productReviews?productId=${id}`).then((res) => {
            setreviewsData(res);
        });
    }, [id]);
    const onChangeInput = (e) => {
        setReviews(() => ({
            ...reviews,
            [e.target.name]: e.target.value
        }))
    };

    const changeRating = (e) => {
        setRating(e.target.value);
        reviews.customerRating = e.target.value
    };
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND',
        }).format(amount);
    };

    const context = useContext(Mycontext);
    const quantity = (val) => {
        setProductQuantity(val);
    };
    const addtoCart = (data) => {
        const user = JSON.parse(localStorage.getItem("user"));
        cartFields.productTitle = productData?.name
        cartFields.image = productData?.images[0]
        cartFields.rating = productData?.rating
        cartFields.price = productData?.price
        cartFields.quantity = productQuantity
        cartFields.subTotal = parseInt(productData?.price * productQuantity);
        cartFields.productId = productData?._id
        cartFields.userID = user?.id
        context.addToCart(cartFields);
    };
    const selectedItem = () => {

    };

    const addReview = (e) => {
        e.preventDefault();
        const user = JSON.parse(localStorage.getItem("user"));

        reviews.customerName = user?.name
        reviews.customerId = user?.id;
        reviews.productId = id;
        setIsLoading(true)
        postData(`/api/productReviews/add`, reviews).then((res) => {
            setIsLoading(false);
            
            setReviews({
                review: "",
                customerRating: 1
            })
            fetchDataFromApi(`/api/productReviews?productId=${id}`).then((res) => {
                setreviewsData(res);
            });
        });
    };

    return (
        <>
            <section className="productDetails section">
                <div className="container">
                    <div className="row">
                        <div className="col-md-4 pl-5">
                            <ProductZoom images={productData?.images} discount={productData?.discount} />
                        </div>

                        <div className="col-md-7 pl-5 pr-5">
                            <h2 className="hd text-capitalize">{productData?.name || "Loading..."}</h2>

                            <ul className="list list-inline d-flex align-items-center">
                                <li className="list-inline-item">
                                    <div className="d-flex align-items-center">
                                        <span className="text-light mr-2">brands</span>
                                        <span>{productData?.brand}</span>
                                    </div>
                                </li>
                                <li className="list-inline-item">
                                    <div className="d-flex align-items-center">
                                        <Rating name="read-only" value={productData?.rating || 0} precision={0.5} readOnly size="small" />
                                        <span className="text-light cursor ml-2">1  Review</span>
                                    </div>
                                </li>
                            </ul>

                            <div className="d-flex info mb-3">
                                <span className="oldPrice">{formatCurrency(productData?.oldprice)}</span>
                                <span className="netPrice text-danger ml-2">{formatCurrency(productData?.price)}</span>
                            </div>
                            <span className="badge badge-success">Còn hàng</span>
                            <p className="mt-2">{productData?.description}</p>
                            <div className="d-flex align-items-center mt-4">
                                <QuantityBox quantity={quantity} selectedItem={selectedItem} />
                                <Button className="btn-blue btn-lg btn-big btn-round ml-3" onClick={() => addtoCart(productData)}><FaCartArrowDown />&nbsp;
                                    {
                                        context.addingInCart === true ? "Thêm..." : " Thêm vào giỏ hàng"
                                    }

                                </Button>
                                <div>
                                    <Tooltip title="thêm vào mục yêu thích" placement="top">
                                        <Button className="btn-blue btn-lg btn-big btn-circle ml-4"><FaRegHeart /></Button>
                                    </Tooltip>
                                    <Tooltip title="thêm vào mục so sánh" placement="top">
                                        <Button className="btn-blue btn-lg btn-big btn-circle ml-2"><MdCompareArrows /></Button>
                                    </Tooltip>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="card mt-5 p-5 detailsPageTabs">
                        <div className="customTabs">
                            <ul className="list list-inline">
                                <li className="list-inline-item">
                                    <Button className={`${activeTabs === 0 && 'active'}`} onClick={() => setActiveTabs(0)}>Miêu tả</Button>
                                </li>
                                <li className="list-inline-item">
                                    <Button className={`${activeTabs === 1 && 'active'}`} onClick={() => setActiveTabs(1)}>Thông tin bổ sung</Button>
                                </li>
                                <li className="list-inline-item">
                                    <Button className={`${activeTabs === 2 && 'active'}`} onClick={() => setActiveTabs(2)}>Đánh giá</Button>
                                </li>
                            </ul>
                            {activeTabs === 0 && <div className="tabContent">
                                <p> phần miêu tả </p>
                            </div>
                            }


                            {activeTabs === 1 && <div className="tabContent">
                                <p> Phần thông tin bổ sung </p>
                            </div>}

                            {
                                activeTabs === 2 && <div className="tabContent">
                                    <div className="row">
                                        <div className="col-md-8">
                                            <h3>
                                                Custom question & answers
                                            </h3>
                                            <br />
                                            {
                                                reviewsData?.length !== 0 && reviewsData?.map((item, index) => {
                                                    return (
                                                        <div className="card p-4 reviewsCard flex-row shadow" key={index}>
                                                            <div className="info">
                                                                <div className="d-flex align-items-center w-100">
                                                                    <h5>{item?.customerName}</h5>
                                                                    <div className="ml-auto">
                                                                        <Rating name="half-rating-read" value={item.customerRating || 0}
                                                                            precision={0.5}
                                                                            onChange={changeRating} />

                                                                    </div>
                                                                </div>
                                                                <h6 className="text-align">
                                                                    {new Intl.DateTimeFormat('vi-VN', {
                                                                        day: '2-digit',
                                                                        month: '2-digit',
                                                                        year: 'numeric',
                                                                        hour: '2-digit',
                                                                        minute: '2-digit',
                                                                        second: '2-digit'
                                                                    }).format(new Date(item?.dateCreated))}
                                                                </h6>
                                                                <p>{item?.review}</p>
                                                            </div>
                                                        </div>
                                                    )
                                                })
                                            }


                                            <br className="res-hide" />

                                            <br className="res-hide" />

                                            <form className="reviewForm" onSubmit={addReview}>
                                                <h4>Thêm đánh giá</h4>
                                                <div className="form-group">
                                                    <textarea className="form-control" placeholder="Write a Review" name="review" onChange={onChangeInput}>

                                                    </textarea>
                                                </div>
                                                <div className="row">

                                                    <div className="col-md-6">
                                                        <div className="form-group">
                                                            <Rating
                                                                name="customerRating"
                                                                value={parseFloat(rating) || 0}
                                                                precision={0.5}
                                                                onChange={changeRating}
                                                            />

                                                        </div>
                                                    </div>
                                                </div>
                                                <br />
                                                <div className="form-group">
                                                    <Button type="submit" className="btn-blue btn-lg btn-big btn-round">
                                                        {
                                                            isLoading === true ? <CircularProgress color="inherit"
                                                                className="loader" /> : "Thêm đánh giá"
                                                        }

                                                    </Button>
                                                </div>
                                            </form>
                                        </div>

                                    </div>
                                </div>
                            }
                        </div>
                    </div>
                    <br />

                    {
                        relatedProductData?.length !== 0 && <RelatedProducts title=" sản phẩm liên quan" data={relatedProductData} />
                    }

                    <RelatedProducts title=" sản phẩm đã xem gần đây" />
                </div>
            </section>
        </>
    );
};

export default ProductDetails;
