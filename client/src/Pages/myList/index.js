import { Link } from "react-router-dom";
import Rating from '@mui/material/Rating';
import QuantityBox from '../../Components/QuantityBox';
import { IoMdClose } from "react-icons/io";
import Button from '@mui/material/Button';
import { IoCart } from "react-icons/io5";
import { useContext, useEffect, useState } from "react";
import { Mycontext } from "../../App";
import { deleteData, fetchDataFromApi, putData } from "../../utils/api";
import { IoBagCheckOutline } from "react-icons/io5";
const MyList  = () => {
    const [myListData, setmyListData] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const context = useContext(Mycontext);
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND',
        }).format(amount);
    };
    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("user"));
        fetchDataFromApi(`/api/myList?userId=${user?.id}`).then((res) => {
            console.log('Data fetched on load:', res);
            setmyListData(res)

        });
    }, []);
 
    const removeItem = (id) => {
        deleteData(`/api/myList/${id}`).then((res) => {
            alert("xóa sản phẩm thành công");
            const user = JSON.parse(localStorage.getItem("user"));
            fetchDataFromApi(`/api/myList?userId=${user?.id}`).then((res) => {
                console.log('Data fetched on load:', res);
                setmyListData(res)
    
            });
        })
    }
    return (
        <>

            <section className="section cartPage">
                <div className="container">
                    <h2 className="hd mb-2">danh mục yêu thích của bạn</h2>
                    <p>Bạn có <b className="text-red">{myListData?.length}</b> sản phẩm trong danh mục yêu thích</p>
                    <div className="row">
                        <div className="col-md-9 pr-5">


                            <div className="table-responsive">
                                <table className="table table-striped">
                                    <thead>
                                        <tr>
                                            <th width="35%"> Sản phẩm</th>
                                            <th width="15%"> Đơn giá</th>
                                            <th width="10%">xóa </th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {myListData?.length !== 0 ? (
                                            myListData?.map((item, index) => (
                                                <tr key={index}>
                                                    <td width="35%">
                                                        <Link to={`/product/${item?.productId}`}>
                                                            <div className="d-flex align-items-center CartItemimgWrapper">
                                                                <div className="imgWrapper">
                                                                    <img
                                                                        src={`${context.baseUrl}uploads/${item?.image || 'default.jpg'}`}
                                                                        className="w-100"
                                                                    />
                                                                </div>
                                                                <div className="info px-3">
                                                                    <h6>{item?.productTitle?.substr(0, 50) + '...'}</h6>
                                                                    <Rating
                                                                        name="read-only"
                                                                        value={item?.rating || 0}
                                                                        precision={0.5}
                                                                        readOnly
                                                                    />
                                                                </div>
                                                            </div>
                                                        </Link>
                                                    </td>
                                                    <td width="15%">{formatCurrency(item?.price)}</td>
                                                   
                                                    <td width="10%">
                                                        <span
                                                            className="remove"
                                                            onClick={() => removeItem(item?._id)}
                                                        >
                                                            <IoMdClose />
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="5" className="text-center">
                                                    Mục yêu thích của bạn đang trống
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>

                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {isLoading === true && <div className="loading"></div>}

        </>
    )
}
export default MyList