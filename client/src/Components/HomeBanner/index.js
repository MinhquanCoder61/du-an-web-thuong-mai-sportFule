import React from "react";
import Slider from "react-slick";
const HomeBanner = () => {
    var settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true
    };
    return (
        <>
            <div className="container mt-3">
                <div className="homeBannerSection">
                    <Slider {...settings}>
                        <div className="item">
                            <img src="https://www.thethaodaiviet.vn/upload/banner/banner-danh-muc-gian-1920x400.jpg?v=1.0.0" className="w-100"></img>
                        </div>
                        <div className="item">
                            <img src="https://www.thethaodaiviet.vn/upload/banner/banner-danh-muc-gian-1920x400.jpg?v=1.0.0" className="w-100"></img>
                        </div>

                    </Slider>
                </div>
            </div>

        </>
    )
}

export default HomeBanner;