import HomeBanner from "../../Components/HomeBanner";
import Button from '@mui/material/Button';
import { FaArrowRightLong } from "react-icons/fa6";
import React, { useContext, useEffect, useState } from "react";
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/swiper-bundle.css';
import ProductItem from "../../Components/ProductItem";
import HomeCat from "../../Components/HomeCat";
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import banner from '../../asset/images/banner.jpg'
import banner3 from '../../asset/images/banner3.jpeg'
import { IoIosMail } from "react-icons/io";
import { fetchDataFromApi } from "../../utils/api";
import { Mycontext } from "../../App";

const Home = () => {
    // var productSliderOpition = {
    //     dots: true,
    //     infinite: false,
    //     speed: 500,
    //     slidesToShow: 4,
    //     slidesToScroll: 1
    // };
    const context = useContext(Mycontext);
    const [featuredProduct, setfeaturedProduct] = useState([]);
    const [ProductsData, setProductsData] = useState([]);
    const [SportData, setSportData] = useState([]);
    const [selectedCat, setSelectedCat] = useState('');
    const [filterData,setFilterData] = useState([]);
    const [value, setValue] = React.useState(0);

    const selectCat = (cat) => {
        setSelectedCat(cat);
    }

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };
    useEffect(() => {
        selectCat(context.CategoryData[0]?.name)
        fetchDataFromApi(`/api/products/featured`).then((res) => {
            setfeaturedProduct(res);
        });
        fetchDataFromApi(`/api/products?perPage=8`).then((res) => {
            setProductsData(res);
        });
       
    }, [])

    useEffect(()=>{
        fetchDataFromApi(`/api/products?catName=${selectedCat}`).then((res) => {
            setFilterData(res);
        });

    },[selectedCat]);
    return (
        <>
            <HomeBanner />
            {
                context.CategoryData?.length !== 0 && <HomeCat catData={context.CategoryData} />
            }


            <section className="homeProducts">
                <div className="container">
                    <div className="row">
                        <div className="col-md-3">
                            <div className="sticky">
                                <div className="banner">
                                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0qsG5GHDJJefKbB9rOd6eYw0j8uDLqUGdlg&s" className="cursor w-100"></img>

                                </div>
                            </div>

                        </div>
                        <div className="col-md-9 productRow">
                            <div className="d-flex align-items-center">
                                <div className="info w-75">
                                    <h3 className="mb-0 hd">SẢN PHẨM PHỔ BIẾN</h3>
                                    <p className="text-align text-sml mb-0">
                                        Đừng bỏ lỡ các ưu đãi hiện tại cho đến hết tháng Ba.
                                    </p>
                                </div>
                                <div className="ml-auto">
                                    <Tabs
                                        value={value}
                                        onChange={handleChange}
                                        variant="scrollable"
                                        scrollButtons="auto"
                                        className="filterTabs"
                                    >
                                        {
                                            context.CategoryData?.map((item, index) => {
                                                return (
                                                    <Tab className="item" key={index} label={item.name}
                                                        onClick={() => selectCat(item.name)} />
                                                )
                                            })
                                        }
                                    </Tabs>

                                </div>

                            </div>
                            <div className="product_row w-100 mt-2">
                                <Swiper
                                    slidesPerView={4}
                                    spaceBetween={10}
                                    pagination={{
                                        clickable: true,
                                    }}
                                    // Thêm dòng này
                                    modules={[Navigation]}
                                    className="mySwiper"
                                >
                                    {
                                        filterData?.productList?.length !== 0 && filterData?.productList?.map((item, index) => {
                                            return (
                                                <SwiperSlide key={index}>
                                                    <ProductItem item={item} />
                                                </SwiperSlide>
                                            )

                                        })
                                    }

                                </Swiper>
                            </div>

                            <div className="d-flex align-items-center mt-4">
                                <div className="info w-75">
                                    <h3 className="mb-0 hd">Sản phẩm mới</h3>
                                    <p className="text-align text-sml mb-0">
                                        Các sản phẩm mới hấp dẫn nhất của shop chúng tôi
                                    </p>
                                </div>


                            </div>
                            <div className="product_row productRow2 w-100 mt-4 d-flex">
                                {
                                    ProductsData?.productList?.length !== 0 && ProductsData?.productList?.map((item, index) => {
                                        return (
                                            <ProductItem key={index} item={item} />
                                        )

                                    })
                                }

                            </div>
                            <div className="d-flex align-items-center mt-4">
                                <div className="info w-75">
                                    <h3 className="mb-0 hd">Sản phẩm nỗi bật</h3>
                                    <p className="text-align text-sml mb-0">
                                        Đừng bỏ lỡ các ưu đãi hiện tại cho đến hết tháng Ba.
                                    </p>
                                </div>
                                <Button className="viewAllBtn ml-auto">View All <FaArrowRightLong /></Button>
                            </div>
                            <div className="product_row w-100 mt-2">
                                <Swiper
                                    slidesPerView={4}
                                    spaceBetween={10}
                                    pagination={{
                                        clickable: true,
                                    }}
                                    // Thêm dòng này
                                    modules={[Navigation]}
                                    className="mySwiper"
                                >
                                    {
                                        featuredProduct?.productList?.length !== 0 && featuredProduct?.productList?.map((item, index) => {
                                            return (
                                                <SwiperSlide key={index}>
                                                    <ProductItem item={item} />
                                                </SwiperSlide>
                                            )

                                        })
                                    }

                                </Swiper>
                            </div>

                            <div className="d-flex mt-4 mb-5 bannerSec">
                                <div className="banner " >
                                    <img src={banner} className="cursor w-100"></img>
                                </div>
                                <div className="banner " >
                                    <img src={banner3} className="cursor w-100"></img>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </section>

            <section className="newsLetterSection mt-3 mb-3 d-flex align-items-center">
                <div className="container">
                    <div className="row">
                        <div className="col-md-6">
                            <p className="text-white mb-1">Giảm giá 20 đô la cho đơn hàng đầu tiên của bạn</p>
                            <h3 className="text-white"> Join our newsletter and get...</h3>
                            <p className="text-light">img elements must have an alt prop, either with meaningful text, or an empty </p>
                            <form>
                                <IoIosMail />
                                <input type="text" placeholder="Địa chỉ email của bạn" />
                                <Button>Đăng kí</Button>
                            </form>

                        </div>

                        <div className="col-md-6">

                        </div>
                    </div>
                </div>
            </section>


        </>
    )
}

export default Home;