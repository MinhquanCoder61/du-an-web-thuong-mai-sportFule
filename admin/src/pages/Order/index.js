import React, { useContext, useEffect, useState } from "react";

import { Breadcrumbs, Checkbox, CircularProgress, Pagination } from "@mui/material";
import HomeIcon from '@mui/icons-material/Home';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { styled } from "@mui/material/styles";
import Chip from "@mui/material/Chip";
import { fetchDataFromApi, putData } from "../../utils/api";

import { Button, Dialog, TextField } from '@mui/material';


import { MdClose } from 'react-icons/md';
import { MyContext } from '../../App';
const StyledBreadcrumb = styled(Chip)(({ theme }) => ({
    backgroundColor: theme.palette.grey[100],
    height: theme.spacing(3),
    color: theme.palette.text.primary,
    fontWeight: theme.typography.fontWeightRegular,
    "&:hover, &:focus": {
        backgroundColor: theme.palette.grey[300],
    },
    "&:active": {
        boxShadow: theme.shadows[1],
        backgroundColor: theme.palette.grey[400],
    },
}));
const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [page, setPage] = useState(1);
    const [products, setproducts] = useState([]);
    const [isOpenModal, setIsOpenModal] = useState(false);
    const context = useContext(MyContext);
    const [singleOrder, setSingleOrder] = useState([]);
    useEffect(() => {
        window.scrollTo(0, 0);
        fetchDataFromApi(`/api/order?page=1&perPage=8`).then((res) => {
            console.log(res)
            setOrders(res)
        });
    }, [])
    const handlePageChange = (event, value) => {
        setPage(value);
        fetchDataFromApi(`/api/order?page=${value}&perPage=8`).then((res) => {
            setOrders(res)
            window.scrollTo({
                top: 200,
                behavior: 'smooth',
            });
        });

    };
    const showProducts = (id) => {
        fetchDataFromApi(`/api/order/${id}`).then((res) => {
            setIsOpenModal(true);
            setproducts(res.data.orderItems);

        })
    }

    const orderStatus = (orderStatus, id) => {
      
        fetchDataFromApi(`/api/order/${id}`).then((res) => {
            const order = {
                customerName: res.data.customerName,
                phoneNumber: res.data.phoneNumber,
                address: res.data.address,
                email: res.data.email,
                userId: res.data.userId,
                orderItems: res.data.orderItems,
                createdAt: new Date(),
                status: orderStatus
            }
   
            putData(`/api/order/${id}`, order).then((res) => {
                fetchDataFromApi(`/api/order?page=${1}&perPage=8`).then((res) => {
                    setOrders(res)
                    window.scrollTo({
                        top: 200,
                        behavior: 'smooth',
                    });
                });
            })
            setSingleOrder(res.data.orderItems);

        })
    }
    return (
        <>
            <div className="right-content w-100">
                <div className="card shadow border-0 w-100 flex-row p-4">
                    <h5 className="mb-0">Danh sách Đơn hàng</h5>
                    <div className="ml-auto d-flex align-items-center">
                        <Breadcrumbs aria-label="breadcrumb" className="ml-auto breadcrumbs_">
                            <StyledBreadcrumb
                                component="a"
                                href="#"
                                label="Dashboard"
                                icon={<HomeIcon fontSize="small" />}
                            />
                            <StyledBreadcrumb
                                label="Order"
                                deleteIcon={<ExpandMoreIcon />}
                            />
                        </Breadcrumbs>

                    </div>
                </div>
                <div className="card shadow border-0 p-3 mt-4">
                    <div className="table-responsive mt-3">
                        <table className="table table-bordered v-align">
                            <thead className="thead-dark">
                                <tr>
                                    <th>Sản phẩm</th>
                                    <th>Tên</th>
                                    <th>Số điện thoại</th>
                                    <th>Địa chỉ</th>
                                    <th>Tổng tiền</th>
                                    <th>Email</th>
                                    <th>User ID</th>
                                    <th>Trạng thái</th>
                                    <th>Ngày mua</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders?.orders?.length > 0 ? (
                                    orders.orders.map((order, index) => (
                                        <tr key={index}>
                                            <td>
                                                <span className='text-blue font-weight-bold cursor' onClick={() => showProducts(order?._id)}>
                                                    Nhấn vào để xem
                                                </span>

                                            </td>
                                            <td>{order.customerName}</td>
                                            <td>{order.phoneNumber}</td>
                                            <td>{order.address}</td>
                                            <td>{order.totalAmount.toLocaleString()} đ</td>
                                            <td>{order.email}</td>
                                            <td>{order.userId}</td>
                                            <td>
                                                {order?.status === "PENDING" ?
                                                    <span className='badge badge-danger cursor'
                                                        onClick={() => orderStatus("CONFIRM", order?._id)}>{order?.status}</span> :
                                                    <span className='badge badge-success cursor'
                                                        onClick={() => orderStatus("PENDING", order?._id)}>{order?.status}</span>
                                                }
                                            </td>
                                            <td>{new Date(order.createdAt).toLocaleString('vi-VN')}</td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="9" className="text-center">
                                            Không có đơn hàng nào.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>

                        <div className="d-flex tableFooter">
                            {orders?.totalPages > 1 && (
                                <div className="d-flex tableFooter">
                                    <Pagination
                                        className="pagination"
                                        count={orders?.totalPages}
                                        page={page}
                                        onChange={handlePageChange}
                                        color="primary"
                                        showFirstButton
                                        showLastButton
                                    />
                                </div>
                            )}



                        </div>
                    </div>
                </div>
            </div>
            <Dialog open={isOpenModal} className='productModal'>
                <Button className='close_' onClick={() => setIsOpenModal(false)}><MdClose /></Button>
                <h4 className='mb-1 font-weight-bold pr-5 mb-4'>
                    product
                </h4>
                <div className="table-responsive orderTable">
                    <table className="table table-striped table-border">
                        <thead className="thead-light">
                            <tr>
                                <th>Id sản phẩm</th>
                                <th>Tên sản phẩm</th>
                                <th>Hình ảnh</th>
                                <th>Số lượng</th>
                                <th>Giá</th>
                                <th>Tổng tiền</th>

                            </tr>
                        </thead>
                        <tbody>
                            {products?.length !== 0 &&
                                products?.map((item, index) => (
                                    <tr key={index}>
                                        <td>{item.productId}</td>
                                        <td style={{ whiteSpace: "inherit" }}>
                                            <span>
                                                {item.productTitle?.substr(0, 30) + "... "}</span></td>
                                        <td>
                                            <img
                                                src={`${context.baseUrl}uploads/${item?.image || 'default.jpg'}`}
                                                alt={item.productTitle}
                                                style={{ width: '50px', height: '50px' }}
                                            />
                                        </td>
                                        <td>{item.quantity}</td>
                                        <td>{item.price.toLocaleString()} đ</td>
                                        <td>{item.subTotal.toLocaleString()} đ</td>
                                    </tr>
                                ))}
                        </tbody>

                    </table>
                </div>
            </Dialog>
        </>
    )
}
export default Orders;