import React, { useContext, useEffect, useState } from 'react';
import { Button, Dialog, Pagination, TextField } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { fetchDataFromApi } from '../../utils/api';
import { MdClose } from 'react-icons/md';
import { Mycontext } from '../../App';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [page, setPage] = useState(1);
    const context = useContext(Mycontext);
    const [products, setproducts] = useState([]);
    const [isOpenModal, setIsOpenModal] = useState(false);
    useEffect(() => {
        window.scrollTo(0, 0);
        fetchOrders(page);
    }, []);

    const fetchOrders = (currentPage) => {
        const user = JSON.parse(localStorage.getItem("user"));
        if (!user || !user.id) {
            console.error("User information is missing!");
            return;
        }

        fetchDataFromApi(`/api/order?userId=${user.id}&page=${currentPage}&perPage=8`).then((res) => {
            console.log(res);
            setOrders(res);
        });
    };



    const handlePageChange = (event, value) => {
        setPage(value);
        fetchOrders(value);
        window.scrollTo({
            top: 200,
            behavior: 'smooth',
        });
    };
    const showProducts = (id) => {
        fetchDataFromApi(`/api/order/${id}`).then((res) => {
            setIsOpenModal(true);
            setproducts(res.data.orderItems);

        })
    }
    return (
        <>
            <section className="section">
                <div className="container">
                    <h2 className="hd">Lịch sử đơn hàng</h2>
                    <div className="table-responsive orderTable">
                        <table className="table table-striped table-border">
                            <thead className="thead-light">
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
                                                    <span className='badge badge-danger'>{order?.status}</span> :
                                                    <span className='badge badge-success'>{order?.status}</span>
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
                    </div>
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
            </section>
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
    );
};

export default Orders;
