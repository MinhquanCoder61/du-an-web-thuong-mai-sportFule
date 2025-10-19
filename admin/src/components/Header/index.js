import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import logo1 from '../../assets/images/logo1.png';
import Button from '@mui/material/Button';
import { IoMdMenu } from "react-icons/io";
import { MdOutlineMenuOpen } from "react-icons/md";
import SearchBox from "../SearchBox";
import { CiLight } from "react-icons/ci";
import Divider from '@mui/material/Divider';
import { FaShoppingCart } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaBell } from "react-icons/fa";
import { GoShieldLock } from "react-icons/go";
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import PersonAdd from '@mui/icons-material/PersonAdd';
import Logout from '@mui/icons-material/Logout';
import { MyContext } from "../../App";
import { useNavigate } from "react-router-dom";

const Header = () => {
    const [anchorEl, setAnchorEl] = useState(null);
    const [isOpennotificationDrop, setisOpennotificationDrop] = useState(false);
    const openMyAcc = Boolean(anchorEl);
    const openNotification = Boolean(isOpennotificationDrop);

    const context = useContext(MyContext);
    const history = useNavigate();
    const handleOpenMyAccDrop = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleCloseMyAccDrop = () => {
        setAnchorEl(null);
    };
    const handleOpennotificationsDrop = () => {
        setisOpennotificationDrop(true);
    };
    const handleClosenotificationsDrop = () => {
        setisOpennotificationDrop(false);
    };
    useEffect(() => {
        console.log(context.user);  // Kiểm tra context.user để xác nhận nó đã cập nhật
    }, [context.user]);  // Phụ thuộc vào sự thay đổi của context.user

    const logout = () => {
        localStorage.clear(); // Xóa tất cả dữ liệu trong localStorage
        context.setUser(null); // Cập nhật trạng thái người dùng trong context (nếu có)
        history("/login") // Chuyển hướng về trang đăng nhập
    };

    return (
        <>
            <header className="d-flex align-items-center">
                <div className="container-fluid w-100">
                    <div className="row d-flex align-items-center w-100">
                        <div className="col-sm-2 part1">
                            <Link to={'/'} className="d-flex align-items-center logo">
                                <img src={logo1} />
                                <span className="ml-2">SPORTFUEL</span>
                            </Link>

                        </div>
                        <div className="col-sm-3 d-flex align-items-center part2 ">
                            <Button className="rounded-circle mr-3" onClick={() => context.setIsToggleSidebar(!context.isToggleSidebar)}>

                                {
                                    context.isToggleSidebar === false ? <MdOutlineMenuOpen /> : <IoMdMenu />
                                }
                            </Button>
                            <SearchBox />
                        </div>
                        <div className="col-sm-7 d-flex align-items-center justify-content-end part3 ">
                            <Button className="rounded-circle mr-3">
                                <CiLight />
                            </Button>
                            <Button className="rounded-circle mr-3" >
                                <FaShoppingCart />
                            </Button>

                            <Button className="rounded-circle mr-3">
                                <MdEmail />
                            </Button>
                            <div className="dropdownWrapper position-relative">
                                <Button className="rounded-circle mr-3" onClick={handleOpennotificationsDrop}>
                                    <FaBell />
                                </Button>
                                <Menu
                                    anchorEl={isOpennotificationDrop}
                                    className="notifications dropdown_list"
                                    id="notifications"
                                    open={openNotification}
                                    onClose={handleClosenotificationsDrop}
                                    onClick={handleClosenotificationsDrop}
                                    transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                                    anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                                >
                                    <div className="head pl-3 pb-2">
                                        <h4>Thông báo(12)</h4>
                                    </div>
                                    <Divider className="mb-1" />

                                    <div className="scroll">
                                        <MenuItem onClick={handleClosenotificationsDrop}>
                                            <div className="d-flex ">
                                                <div className="userImg">
                                                    <span className="rounded-circle">
                                                        <img src="https://p9-sign-sg.tiktokcdn.com/aweme/1080x1080/tos-alisg-avt-0068/912fd78f988cc8253148072d3ba7cbe4.jpeg?lk3s=a5d48078&nonce=6394&refresh_token=f180070b9ee244323bb9ab4bda5219b0&x-expires=1734192000&x-signature=RdM4zbpOW30ReTMlJqd8AzlZEc4%3D&shp=a5d48078&shcp=81f88b70" />
                                                    </span>
                                                </div>

                                                <div className="dropdownInfo">
                                                    <h4>
                                                        <span>
                                                            <b>Quân</b>
                                                            sdsđsddddddddddddddddddddđ

                                                            <b> sds</b>
                                                        </span>
                                                    </h4>
                                                    <p className="text-sky mb-0">
                                                        vài giây trước
                                                    </p>
                                                </div>

                                            </div>
                                        </MenuItem>
                                        <MenuItem onClick={handleClosenotificationsDrop}>
                                            <div className="d-flex ">
                                                <div className="userImg">
                                                    <span className="rounded-circle">
                                                        <img src="https://p9-sign-sg.tiktokcdn.com/aweme/1080x1080/tos-alisg-avt-0068/912fd78f988cc8253148072d3ba7cbe4.jpeg?lk3s=a5d48078&nonce=6394&refresh_token=f180070b9ee244323bb9ab4bda5219b0&x-expires=1734192000&x-signature=RdM4zbpOW30ReTMlJqd8AzlZEc4%3D&shp=a5d48078&shcp=81f88b70" />
                                                    </span>
                                                </div>

                                                <div className="dropdownInfo">
                                                    <h4>
                                                        <span>
                                                            <b>Quân</b>
                                                            sdsđsddddddddddddddddddddđ

                                                            <b> sds</b>
                                                        </span>
                                                    </h4>
                                                    <p className="text-sky mb-0">
                                                        vài giây trước
                                                    </p>
                                                </div>

                                            </div>
                                        </MenuItem>
                                        <MenuItem onClick={handleClosenotificationsDrop}>
                                            <div className="d-flex ">
                                                <div className="userImg">
                                                    <span className="rounded-circle">
                                                        <img src="https://p9-sign-sg.tiktokcdn.com/aweme/1080x1080/tos-alisg-avt-0068/912fd78f988cc8253148072d3ba7cbe4.jpeg?lk3s=a5d48078&nonce=6394&refresh_token=f180070b9ee244323bb9ab4bda5219b0&x-expires=1734192000&x-signature=RdM4zbpOW30ReTMlJqd8AzlZEc4%3D&shp=a5d48078&shcp=81f88b70" />
                                                    </span>
                                                </div>

                                                <div className="dropdownInfo">
                                                    <h4>
                                                        <span>
                                                            <b>Quân</b>
                                                            sdsđsddddddddddddddddddddđ

                                                            <b> sds</b>
                                                        </span>
                                                    </h4>
                                                    <p className="text-sky mb-0">
                                                        vài giây trước
                                                    </p>
                                                </div>

                                            </div>
                                        </MenuItem>




                                    </div>
                                    <div className="pl-3 pr-3 w-100 pt-3 pb-1">
                                        <Button className="btn-red w-100">Xem tất cả thông báo</Button>
                                    </div>
                                </Menu>
                            </div>
                            {
                                context.isLogin !== true ?
                                    <Link to={'/login'}> <Button className="btn-red btn-lg btn-round">Đăng nhập</Button></Link> :
                                    <div className="myAccWrapper">
                                        <Button className="myAcc d-flex align-items-center" onClick={handleOpenMyAccDrop}>
                                            <div className="userImg">
                                                <span className="rounded-circle">
                                                    {context.user?.name?.charAt(0)}
                                                </span>
                                            </div>


                                            <div className="userInfo">
                                                <h4>{context.user?.name}</h4>
                                                <p className="mb-0">{context.user?.email}</p>
                                            </div>
                                        </Button>
                                        <Menu
                                            anchorEl={anchorEl}
                                            id="account-menu"
                                            open={openMyAcc}
                                            onClose={handleCloseMyAccDrop}
                                            onClick={handleCloseMyAccDrop}
                                            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                                            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                                        >

                                            <MenuItem onClick={handleCloseMyAccDrop}>
                                                <ListItemIcon>
                                                    <PersonAdd fontSize="small" />
                                                </ListItemIcon>
                                                My Account
                                            </MenuItem>
                                            <MenuItem onClick={handleCloseMyAccDrop}>
                                                <ListItemIcon>
                                                    <GoShieldLock />
                                                </ListItemIcon>
                                                Reset password
                                            </MenuItem>
                                            <MenuItem onClick={() => { logout(); handleCloseMyAccDrop(); }}>
                                                <ListItemIcon>
                                                    <Logout fontSize="small" />
                                                </ListItemIcon>
                                                Logout
                                            </MenuItem>

                                        </Menu>

                                    </div>
                            }



                        </div>
                    </div>
                </div>
            </header>
        </>
    )
}
export default Header;