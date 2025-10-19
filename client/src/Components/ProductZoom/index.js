import { Swiper, SwiperSlide } from "swiper/react";
import InnerImageZoom from 'react-inner-image-zoom';
import { Navigation } from 'swiper/modules';
import 'react-inner-image-zoom/lib/InnerImageZoom/styles.css';
import { useContext, useRef, useState } from "react";
import { Mycontext } from "../../App";
const ProductZoom = (props) => {
    const zoomSliderBig = useRef();
    const zoomSlider = useRef();
    const [slideIndex, setSlideIndex] = useState(0);
    const context = useContext(Mycontext);

    const goto = (index) => {
        if (zoomSlider.current && zoomSliderBig.current) {
            zoomSlider.current.swiper.slideTo(index);
            zoomSliderBig.current.swiper.slideTo(index);
        }

        setSlideIndex(index);
        zoomSlider.current.swiper.slideTo(index); // Đồng bộ slider nhỏ
        zoomSliderBig.current.swiper.slideTo(index); // Đồng bộ slider lớn
    };


    return (
        <div className="productZoom">
            <div className="productZoom productZoomBig position-relative mb-3">
                <div className='badge badge-primary'>{props?.discount}%</div>
                <Swiper
                    slidesPerView={1}
                    spaceBetween={0}
                    navigation={false}
                    slidesPerGroup={1}
                    modules={[Navigation]}
                    onSlideChange={(swiper) => setSlideIndex(swiper.activeIndex)}
                    className="zoomSliderBig"
                    ref={zoomSliderBig}>

                    {
                        props?.images?.map((img, index) => {
                            return (
                                <SwiperSlide key={index}>
                                    <div className='item'>
                                        <InnerImageZoom zoomType='hover' zoomScale={1}
                                            src={`${context.baseUrl}uploads/${img || 'default.jpg'}`} />
                                    </div>
                                </SwiperSlide>
                            )
                        })
                    }


                </Swiper>
            </div>


            <Swiper
                slidesPerView={4}
                spaceBetween={0}
                navigation={false}
                slidesPerGroup={1}
                modules={[Navigation]}
                onSlideChange={(swiper) => setSlideIndex(swiper.activeIndex)}
                className="zoomSlider"
                ref={zoomSlider}>
                {
                    props?.images?.map((img, index) => {
                        return (
                            <SwiperSlide key={index}>
                                <div className={`item ${slideIndex === index && 'item_active'}`} key={index}>
                                    <img src={`${context.baseUrl}uploads/${img || 'default.jpg'}`}
                                        className='w-100' onClick={() => goto(index)} />
                                </div>
                            </SwiperSlide>
                        )
                    })
                }


            </Swiper>

        </div>
    )
}
export default ProductZoom;