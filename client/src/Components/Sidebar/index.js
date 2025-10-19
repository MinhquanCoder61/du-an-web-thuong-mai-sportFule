
import Checkbox from '@mui/material/Checkbox';
import RangeSlide from 'react-range-slider-input';
import 'react-range-slider-input/dist/style.css';
import { useEffect, useState } from 'react';
import { useContext } from 'react';
import { Mycontext } from '../../App';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import { useParams } from 'react-router-dom';
import Rating from '@mui/material/Rating';

const Sidebar = (props) => {
    const [value, setValue] = useState([1000, 10000000]); // Đảm bảo giá trị tối đa là 10 triệu

    const [value2, setValue2] = useState(0);
    const [subCatId, setSubCatId] = useState('');
    const context = useContext(Mycontext);
    const [filterSubCat, setfilterSubCat] = useState('');
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND',
        }).format(amount);
    };

    const { id } = useParams();

    useEffect(() => {
        setSubCatId(id);
    }, [id])

    const handleChange = (event) => {
        setfilterSubCat(event.target.value);
        props.filter(event.target.value);
        setSubCatId(event.target.value);
    };

    useEffect(() => {
        props.filterByPrice(value, id);
    }, [value]);
    const filterByRating = (rating) => {
        props.filterByRating(rating, subCatId)
    }
    return (
        <div className="sidebar">
            <div className='sticky'>
                <div className="filterBox">
                    <h6>LOẠI SẢN PHẨM</h6>

                    <div className='scroll'>
                        <ul>
                            <RadioGroup
                                aria-labelledby="demo-controlled-radio-buttons-group"
                                name="controlled-radio-buttons-group"
                                value={filterSubCat}
                                onChange={handleChange}
                            >
                                {
                                    context.subCategoryData?.length !== 0 && context.subCategoryData?.map((item, index) => {
                                        return (
                                            <li>
                                                <FormControlLabel value={item?._id} control={<Radio />} label={item?.subCat} />
                                            </li>

                                        )
                                    })
                                }

                            </RadioGroup>
                        </ul>
                    </div>
                </div>
                <div className="filterBox">
                    <h6>Lọc theo giá </h6>
                    <RangeSlide value={value} onInput={setValue} min={1000} max={10000000} step={5} />
                    <div className='d-flex pt-2 pb-2 priceRange'>
                        <span>From: <strong className='text-dark'>{formatCurrency(value[0])}</strong></span>
                        <span className='ml-auto'>To: <strong className='text-dark'>{formatCurrency(value[1])}</strong></span>
                    </div>
                </div>




                <div className="filterBox">
                    <h6>Lọc theo Đánh Giá</h6>

                    <div className='scroll'>
                        {/* <ul>
                            <li>
                                <FormControlLabel className='w-100' control={<Checkbox />} label="Nike" />
                            </li>
                            <li>
                                <FormControlLabel className='w-100' control={<Checkbox />} label="Adidas" />
                            </li>
                            <li>
                                <FormControlLabel className='w-100' control={<Checkbox />} label="Puma" />
                            </li>
                            <li>
                                <FormControlLabel className='w-100' control={<Checkbox />} label="Optimum Nutrition (ON)" />
                            </li>
                            <li>
                                <FormControlLabel className='w-100' control={<Checkbox />} label="MyProtein" />
                            </li>
                            <li>
                                <FormControlLabel className='w-100' control={<Checkbox />} label="BSN (Bio-Engineered Supplements and Nutrition)x" />
                            </li>


                        </ul> */}
                        <ul>
                            <li onClick={() => filterByRating(5)}>
                                <Rating name="read-only" value={5} size='smail' readOnly
                                />
                            </li>
                            <li onClick={() => filterByRating(4)} >
                                <Rating name="read-only" value={4} size='smail' readOnly
                                />
                            </li>
                            <li onClick={() => filterByRating(3)}>
                                <Rating name="read-only" value={3} size='smail' readOnly
                                />
                            </li>
                            <li onClick={() => filterByRating(2)}>
                                <Rating name="read-only" value={2} size='smail' readOnly
                                />
                            </li>
                            <li onClick={() => filterByRating(1)}>

                                <Rating name="read-only" value={1} size='smail' readOnly
                                />
                            </li>

                        </ul>




                    </div>
                </div>
            </div>
        </div>
    )
}
export default Sidebar;