import React, { useContext, useEffect, useState } from 'react';
import Button from '@mui/material/Button';
import { FaAngleDown, FaSearch } from 'react-icons/fa';
import Dialog from '@mui/material/Dialog';
import { IoCloseSharp } from "react-icons/io5";
import Slide from '@mui/material/Slide';
import { Mycontext } from '../../App';
import axios from 'axios';

const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});

const CountryDropdown = () => {
    const [isOpenModal, setisOpenModal] = useState(false);
    const [selectedTab, setselectedTab] = useState(null);
    const [selectedCountry, setSelectedCountry] = useState('Select location'); // Trạng thái quốc gia đã chọn
    const [countryList, setCountryList] = useState([]);

    const context = useContext(Mycontext);

    const selectCountry = (index) => {
        setselectedTab(index);
        setSelectedCountry(countryList[index]?.country || 'Select location'); // Cập nhật quốc gia đã chọn
        setisOpenModal(false);
        console.log(`Selected country index: ${index}`);
    };

    useEffect(() => {
        setCountryList(context.countryList);
    }, [context]);

    const filterList = (e) => {
        const keyword = e.target.value.toLowerCase();

        const filteredList = context.countryList.filter((item) => {
            return item.country.toLowerCase().includes(keyword);
        });
        setCountryList(filteredList); // Cập nhật danh sách quốc gia sau khi tìm kiếm
    };

    return (
        <>
            <Button className="countryDrop" onClick={() => setisOpenModal(true)}>
                <div className="info d-flex flex-column">
                    <span className="lable">Your location</span>
                    <span className="name">
                        {selectedCountry.length > 10 ? `${selectedCountry.substring(0, 10)}...` : selectedCountry}
                    </span>
                    {/* Hiển thị quốc gia đã chọn */}
                </div>
                <span className="ml-auto"><FaAngleDown /></span>
            </Button>

            <Dialog open={isOpenModal} className="locationModal" TransitionComponent={Transition}>
                <h3 className="mb-0">Chọn địa điểm nào dưới đây</h3>
                <p>Enter your address and we will specify the offer for your area.</p>
                <Button className="close_" onClick={() => setisOpenModal(false)}>
                    <IoCloseSharp />
                </Button>
                <div className="headerSearch w-100">
                    <input
                        type="text"
                        placeholder="Tìm kiếm quốc gia..."
                        onChange={filterList}
                    />
                    <Button><FaSearch /></Button>
                </div>
                <ul className="countryList mt-3">
                    {countryList.length > 0 ? (
                        countryList.map((item, index) => (
                            <li key={index}>
                                <Button
                                    onClick={() => selectCountry(index)}
                                    className={`${selectedTab === index ? 'active' : ''}`}
                                >
                                    {item.country}
                                </Button>
                            </li>
                        ))
                    ) : (
                        <p>Không có quốc gia nào phù hợp với tìm kiếm.</p>
                    )}
                </ul>
            </Dialog>
        </>
    );
};

export default CountryDropdown;
