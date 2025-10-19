import React, { useContext } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { Mycontext } from "../../App";

const HomeCat = (props) => {
    const context = useContext(Mycontext);
    console.log("sdsd",props.catData);
    return (
        <section className="homeCat">
            <div className="container">
                <h3 className="mb-4 hd cursor">Danh mục nổi bật</h3>
                <Swiper
                    slidesPerView={4}
                    spaceBetween={15}
                    pagination={{
                        clickable: true,
                    }}
                    modules={[Navigation]}
                    className="mySwiper"
                >
                    {props.catData?.length > 0 &&
                        props.catData.map((cat, index) => (
                            <SwiperSlide key={index}>
                                <div className="item text-center" style={{ background: cat.color }}>
                                    <img
                                        src={`${context.baseUrl || ""}uploads/${cat.images?.[0]}`}
                                        className="img-fluid"
                                        alt={cat.name}
                                    />
                                    <h6>{cat.name}</h6>
                                </div>
                            </SwiperSlide>
                        ))}
                </Swiper>
            </div>
        </section>
    );
};

export default HomeCat;
