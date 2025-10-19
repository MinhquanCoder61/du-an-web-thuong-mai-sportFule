import Sidebar from "../../Components/Sidebar";
import Button from '@mui/material/Button';
import { IoMdMenu } from "react-icons/io";
import { CgMenuGridR } from "react-icons/cg";
import { CgLayoutGrid } from "react-icons/cg";
import { TfiLayoutGrid4Alt } from "react-icons/tfi";
import { FaAngleDown } from "react-icons/fa6";
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { useContext, useEffect, useState } from "react";
import ProductItem from "../../Components/ProductItem";
import Pagination from '@mui/material/Pagination';
import { useParams } from "react-router-dom";
import { fetchDataFromApi } from "../../utils/api";
import { Mycontext } from "../../App";

const SearchPage = () => {
    const [anchorEl, setAnchorEl] = useState(null);
    const [productView, setProductView] = useState('four');
    const [productData, setProductData] = useState([]);
    const openDropdown = Boolean(anchorEl);
    const context = useContext(Mycontext)
    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };

    const { id } = useParams();
    useEffect(() => {
        fetchDataFromApi(`/api/products?subCatId=${id}`).then((res) => {
            console.log(res.productList);
            setProductData(res.productList);
        });
    }, [id]);
    useEffect(() =>{
        window.scrollTo(0,0);
        
        setProductData(context.searchData)
        console.log(context.searchData)
    },[context.searchData])
    const filterData = (subCatId) => {
        fetchDataFromApi(`/api/products?subCatId=${subCatId}`).then((res) => {
            setProductData(res.productList);

        })
    };

    const filterByPrice = (price, subCatId) => {
        fetchDataFromApi(`/api/products?minPrice=${price[0]}&maxPrice=${price[1]}&subCatId=${subCatId}`).then((res) => {
            setProductData(res.productList);
        });
    };
    const filterByRating = (rating, subCatId) => {
        fetchDataFromApi(`/api/products?rating=${rating}&subCatId=${subCatId}`).then((res) => {
            setProductData(res.productList);

        })
    };

    return (
        <section className="product_Listing_Page">
            <div className="container">
                <div className="productListing d-flex">
                    <Sidebar filter={filterData} filterByPrice={filterByPrice} filterByRating={filterByRating} />
                    <div className="content_right">
                        <img src="https://www.thethaodaiviet.vn/upload/banner/banner-danh-muc-gian-1920x400.jpg?v=1.0.0" className="w-100" style={{ borderRadius: '8px' }}></img>
                        <div className="showBy mt-3 mb-3 d-flex align-items-center">
                            <div className="d-flex align-items-center btnWrapper">
                                <Button className={productView === 'one' && 'act'} onClick={() => setProductView('one')}><IoMdMenu />
                                </Button>
                                <Button className={productView === 'two' && 'act'} onClick={() => setProductView('two')}><CgLayoutGrid />
                                </Button>
                                <Button className={productView === 'three' && 'act'} onClick={() => setProductView('three')}><CgMenuGridR />
                                </Button>
                                <Button className={productView === 'four' && 'act'} onClick={() => setProductView('four')}><TfiLayoutGrid4Alt />
                                </Button>
                            </div>
                            <div className="ml-auto showByFilter">
                                <Button onClick={handleClick}>show 9 <FaAngleDown /></Button>
                                <Menu
                                    className="w-100 showPerPageDropdown"
                                    id="basic-menu"
                                    anchorEl={anchorEl}
                                    open={openDropdown}
                                    onClose={handleClose}
                                    MenuListProps={{
                                        'aria-labelledby': 'basic-button',
                                    }}
                                >
                                    <MenuItem onClick={handleClose}>10</MenuItem>
                                    <MenuItem onClick={handleClose}>20</MenuItem>
                                    <MenuItem onClick={handleClose}>30</MenuItem>
                                    <MenuItem onClick={handleClose}>40</MenuItem>
                                    <MenuItem onClick={handleClose}>50</MenuItem>
                                </Menu>
                            </div>
                        </div>
                        <div className="productListing">
                            {productData?.length > 0 ? (
                                productData.map((item, index) => (
                                    <ProductItem key={index} itemView={productView} item={item} />
                                ))
                            ) : (
                                <p>Không tìm thấy sản phẩm nào.</p>
                            )}

                        </div>
                        <div className="d-flex align-items-center justify-content-center mt-5">
                            <Pagination count={10} color="primary" size="large" />

                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default SearchPage;