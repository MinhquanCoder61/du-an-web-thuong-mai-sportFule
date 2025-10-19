import { useContext } from 'react';
import { Mycontext } from '../../App'; // Đảm bảo rằng đường dẫn này đúng với nơi bạn định nghĩa Mycontext
import { CgGym } from "react-icons/cg";
import { Link } from "react-router-dom";
import { FaSquareFacebook } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";

const Footer = () => {
    const { isHeaderFooterShow, setIsHeaderFooterShow } = useContext(Mycontext); // Lấy dữ liệu từ context

    return(
        <footer>
            <div className="container">
                <div className="topInfo row">
                    <div className="col d-flex align-items-center">
                        <span><CgGym/></span>
                        <span className="ml-2">Everyday fresh products </span>
                    </div>
                    <div className="col d-flex align-items-center">
                        <span><CgGym/></span>
                        <span className="ml-2">Everyday fresh products </span>
                    </div>
                 
                    <div className="col d-flex align-items-center">
                        <span><CgGym/></span>
                        <span className="ml-2">Everyday fresh products </span>
                    </div>
                 
                    <div className="col d-flex align-items-center">
                        <span><CgGym/></span>
                        <span className="ml-2">Everyday fresh products </span>
                    </div>
                </div>
                <div className="row mt-5 linksWrap">
                    {/* Các phần còn lại không thay đổi */}
                </div>

                <div className="copyright mt-3 pt-3 pb-3 d-flex">
                    <p> Copyright 2024. All rights reserved</p>
                    <ul className="list list-inline ml-auto mb-0 socials">
                        <li className="list-inline-item">
                            <Link to="#">
                                <FaSquareFacebook/>
                            </Link>
                        </li>
                        <li className="list-inline-item">
                            <Link to="#">
                                <FaTwitter/>
                            </Link>
                        </li>
                        <li className="list-inline-item">
                            <Link to="#">
                                <FaInstagramSquare/>
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </footer>   
    )
}

export default Footer;
