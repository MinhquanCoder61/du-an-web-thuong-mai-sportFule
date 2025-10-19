import { Link, useNavigate } from "react-router-dom";
import Logo1 from "../../asset/images/logoWeb.jpg";
import Button from '@mui/material/Button';
import { FaAngleDown } from "react-icons/fa6";
import CountryDropdown from "../CountryDropdown";

import { FaRegUserCircle } from "react-icons/fa";
import { FaCartArrowDown } from "react-icons/fa6";
import SeachBox from "./SeachBox";
import Navigation from "./Navigation";
import { Mycontext } from "../../App";
import { useContext, useState } from "react";
import Avatar from '@mui/material/Avatar';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import Divider from '@mui/material/Divider';
import { IoLogOut } from "react-icons/io5";
import { FaUser } from "react-icons/fa";
import { FaCheckSquare } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
const Header = () => {
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);
    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };
    const history = useNavigate();
    const logout = () => {
        localStorage.clear(); // Xóa tất cả dữ liệu trong localStorage
        context.setUser(null); // Cập nhật trạng thái người dùng trong context (nếu có)
        context.setIsLogin(false);
    };
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND',
        }).format(amount);
    };
    const context = useContext(Mycontext);
    return (
        <>
            <div className="headerWrapper">
                <div className="top-strip bg-puprle">
                    <div className="container">
                        <p className="mb-0 mt-0 text-center"> Chào mừng bạn đến với trang <b>WB</b> của chúng tôi! Khám phá nhiều thông tin thú vị và hữu ích ngay tại đây.</p>
                    </div>
                </div>

                <header className="header">
                    <div className="container">
                        <div className="row">
                            <div className="logoWrapper d-flex align-items-center col-sm-2">
                                <Link to={'/'}><img src={Logo1} alt="logo" /></Link>
                            </div>
                            <div className='col-sm-10 d-flex align-items-center part2'>
                                {
                                    context.countryList.length !== 0 && <CountryDropdown />
                                }

                                {/* {Header seach start here} */}
                                <SeachBox />
                                {/* {Header seach end here} */}
                                <div className="part3 d-flex align-items-center ml-auto">
                                    {
                                        context.isLogin !== true ? <Link to="/signIn"><Button className="btn-blue btn-round mr-3">Đăng nhập</Button></Link> :


                                            <>
                                                <Button onClick={handleClick} className="circle mr-3"><FaRegUserCircle /></Button>
                                                <Menu
                                                    anchorEl={anchorEl}
                                                    id="account-menu"
                                                    open={open}
                                                    onClose={handleClose}
                                                    onClick={handleClose}

                                                    transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                                                    anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                                                >


                                                    <MenuItem onClick={handleClose}>
                                                        <ListItemIcon>
                                                            <FaUser />
                                                        </ListItemIcon>
                                                        Tài khoản
                                                    </MenuItem>
                                                    <Link to="/orders" >
                                                    <MenuItem onClick={handleClose}>
                                                        <ListItemIcon>
                                                            <FaCheckSquare />
                                                        </ListItemIcon>
                                                        Đơn hàng
                                                    </MenuItem>
                                                    </Link>
                                                    <Link to="/myList" >
                                                        <MenuItem onClick={handleClose}>
                                                            <ListItemIcon>
                                                                <FaHeart />
                                                            </ListItemIcon>
                                                            Danh sách yêu thích
                                                        </MenuItem>
                                                    </Link>
                                                    <MenuItem onClick={() => { logout(); handleClose(); }}>
                                                        <ListItemIcon>
                                                            <IoLogOut />
                                                        </ListItemIcon>
                                                        Logout
                                                    </MenuItem>
                                                </Menu>
                                            </>
                                    }


                                    <div className="ml-auto cartTab d-flex align-items-center">
                                        <span className="price">
                                            {

                                                formatCurrency(
                                                    context.cartData?.length !== 0 && context.cartData?.map(item => parseInt(item.price) * item.quantity).reduce((total, value) => total + value, 0))
                                            }
                                        </span>
                                        <div className="position-relative ml-2">
                                            <Link to='/cart'>
                                                <Button className="circle "><FaCartArrowDown /></Button>
                                            </Link>
                                            <span className="count d-flex align-items-center justify-content-center">{context.cartData?.length}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>
                {
                    context.subCategoryData?.length !== 0 && <Navigation navData={context.subCategoryData} />
                }


            </div>
        </>
    )
}

export default Header;