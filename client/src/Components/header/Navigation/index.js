import Button from '@mui/material/Button';
import { MdOutlineMenu } from "react-icons/md";
import { FaAngleDown } from "react-icons/fa6";
import { Link } from 'react-router-dom';
import { MdOutlineSportsTennis } from "react-icons/md";
import { LiaNutritionix } from "react-icons/lia";
import { AiFillTrademarkCircle } from "react-icons/ai";
import { MdArticle } from "react-icons/md";
import { MdContactless } from "react-icons/md";
import { useState } from 'react';
import { FaAngleRight } from "react-icons/fa6";
const Navigation = (props) => {
    const [isopenSidebarVal, setiopenSidebarVal] = useState(false);
    return (
        <nav>
            <div className="container">
                <div className="row">
                    <div className="col-sm-3 navPart1">
                        <div className='catWrapper'>
                            <Button className="allcatTab align-items-center" onClick={() => setiopenSidebarVal(!isopenSidebarVal)}>
                                <span className='icon1 mr-2'><MdOutlineMenu /></span>
                                <span class="text">Tất cả mục loại</span>
                                <span className='icon2 ml-2'><FaAngleDown /></span>
                            </Button>
                            <div className={`sidebarNav ${isopenSidebarVal === true ? 'open' : ''} `}>
                                <ul>
                                    <li><Link to="/"><Button >dụng cụ thể thao <FaAngleRight className='ml-auto' /></Button></Link>
                                        <div className='submenu'>
                                            <Link to="/"><Button >quần áo </Button></Link>
                                            <Link to="/"><Button >quần áo </Button></Link>
                                            <Link to="/"><Button >quần áo </Button></Link>
                                            <Link to="/"><Button >quần áo </Button></Link>
                                        </div>
                                    </li>
                                    <li>  <Link to="/"><Button >quần áo </Button></Link></li>
                                    <li>  <Link to="/"><Button >quần áo </Button></Link></li>
                                    <li>  <Link to="/"><Button >quần áo </Button></Link></li>
                                    <li>  <Link to="/"><Button >quần áo </Button></Link></li>
                                    <li>  <Link to="/"><Button >quần áo </Button></Link></li>
                                    <li>  <Link to="/"><Button >quần áo </Button></Link></li>
                                    <li>  <Link to="/"><Button >quần áo </Button></Link></li>
                                </ul>


                            </div>
                        </div>


                    </div>
                    <div className="col-sm-9 navPart2 d-flex align-items-center">
                        <ul className='list list-inline ml-auto'>
                            <li className='list-inline-item'>
                                <Link to='/'>Home</Link>
                            </li>
                            {
                                props.navData?.length !== 0 && props.navData?.map((item,index)=>{
                                    return(
                                        <li className='list-inline-item'>
                                        <Link to={`/subCat/${item?._id}`}>{item?.subCat}</Link>
                                      
                                    </li>
                                    )
                                })
                            }
                           

                        </ul>
                    </div>
                </div>
            </div>
        </nav>
    )
}
export default Navigation