import DashboardBox from "./components/DashboardBox";


import Menu from '@mui/material/Menu';


import { IoIosTimer } from "react-icons/io";
import { HiDotsVertical } from "react-icons/hi";


import { Chart } from "react-google-charts";
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { FaEye } from "react-icons/fa";
import { FaPencilAlt } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import Pagination from '@mui/material/Pagination';
import { FaUser } from "react-icons/fa";
import { IoMdCart } from "react-icons/io";
import { MdShoppingBag } from "react-icons/md";
import { GiStarsStack } from "react-icons/gi";
import MenuItem from '@mui/material/MenuItem';
import { use, useContext, useEffect, useState } from "react";
import Button from '@mui/material/Button';
import React from "react";
import { Checkbox, Rating } from "@mui/material";
import { Link } from "react-router-dom";
import { deleteData, fetchDataFromApi } from "../../utils/api";
import { MyContext } from "../../App";
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
const data = [
    ["Year", "Sales", "Expenses"],
    ["2013", 1000, 400],
    ["2014", 2122, 460],
    ["2015", 660, 1120],
    ["2016", 1030, 540],

];
const options = {
    'backgroundColor': 'transparent',
    'chartArea': { 'width': '100%', 'height': '80%' }
};
const Dashboard = () => {
    const [productList, setProductList] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [confirmDelete, setConfirmDelete] = useState(false);
    const [deleteId, setDeleteId] = useState(null);

    const [showBysetCatBy, setCatBy] = useState('');
    const [showBy, setshowBy] = useState('');
    const ITEM_HEIGHT = 48;
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);
    const perPage = 10
    const context = useContext(MyContext);
    const label = { inputProps: { 'aria-label': 'Checkbox demo' } };
    const confirmDeleteProduct = (id) => {
        setDeleteId(id);
        setConfirmDelete(true); // Hiển thị hộp thoại xác nhận xóa
    };

    useEffect(() => {
        window.scrollTo(0, 0);
        fetchDataFromApi(`/api/products?page=${currentPage}`).then((res) => {
            setProductList(res.productList);
            setTotalPages(res.totalPages);
        });
    }, [currentPage]);

    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };
    const deleteProduct = () => {
        deleteData(`/api/products/${deleteId}`).then(() => {
            fetchDataFromApi(`/api/products?page=${currentPage}`).then((res) => {
                setProductList(res.productList);
                setTotalPages(res.totalPages);
                setConfirmDelete(false); // Đóng hộp thoại sau khi xóa
            });
        });
    };
    const handlePageChange = (event, value) => {
        setCurrentPage(value);  // Thay đổi trang hiện tại
    };
    return (
        <>
            <div className="right-content w-100">
                <div className="row dashboardBoxWrapperRow">
                    <div className="col-md-8">
                        <div className="dashboardBoxWrapper d-flex">
                            <DashboardBox color={["#1da256", "#48d483"]} icon={<FaUser />} grow={true} />
                            <DashboardBox color={["#c012e2", "#eb64fe"]} icon={<IoMdCart />} />
                            <DashboardBox color={["#2c78e5", "#60aff5"]} icon={<MdShoppingBag />} />
                            <DashboardBox color={["#e1950e", "#f3cd29"]} icon={<GiStarsStack />} />
                        </div>
                    </div>

                    <div className="col-md-4 pl-0">
                        <div className="box graphBox">
                            <div className="d-flex align-items-center w-100 bottomEle">
                                <h6 className="text-white mb-0 mt-0">Tổng doanh thu</h6>
                                <div className="ml-auto">
                                    <Button className="ml-auto toggleIcon" onClick={handleClick}><HiDotsVertical /></Button>
                                    <Menu
                                        className="dropdown_menu"
                                        MenuListProps={{
                                            'aria-labelledby': 'long-button',
                                        }}
                                        anchorEl={anchorEl}
                                        open={open}
                                        onClose={handleClose}
                                        slotProps={{
                                            paper: {
                                                style: {
                                                    maxHeight: ITEM_HEIGHT * 4.5,
                                                    width: '20ch',
                                                },
                                            },
                                        }}
                                    >
                                        <MenuItem key="lastDay" onClick={handleClose}>
                                            <IoIosTimer />Last Day</MenuItem>
                                        <MenuItem key="lastWeek" onClick={handleClose}>
                                            <IoIosTimer />Last Week</MenuItem>
                                        <MenuItem key="lastDay" onClick={handleClose}>
                                            <IoIosTimer />Last Month</MenuItem>
                                        <MenuItem key="lastWeek" onClick={handleClose}>
                                            <IoIosTimer />Last Year</MenuItem>
                                    </Menu>
                                </div>
                            </div>
                            <h3 className="text-white font-weight-bold">$3,787,681.00</h3>
                            <p >3,343,334 in last month</p>
                            <Chart
                                chartType="PieChart"
                                width="100%"
                                height="180px"
                                data={data}
                                options={options}
                            />
                        </div>
                    </div>
                </div>
                <div className="card shadow border-0 p-3 mt-4">
                    <h3 className="hd">Các sản phẩm bán chạy</h3>
                    <div className="row cardFilters mt-3">
                        <div className="col-md-3">
                            <h4>Lọc</h4>
                            <FormControl size="small" className="w-100">
                                <Select
                                    value={showBy}
                                    onChange={(e) => setshowBy(e.target.value)}
                                    displayEmpty
                                    inputProps={{ 'aria-label': 'Without label' }}
                                    className="w-100"
                                >
                                    <MenuItem value="">
                                        <em>None</em>
                                    </MenuItem>
                                    <MenuItem value={10}>Ten</MenuItem>
                                    <MenuItem value={20}>Twenty</MenuItem>
                                    <MenuItem value={30}>Thirty</MenuItem>
                                </Select>
                            </FormControl>
                        </div>
                        <div className="col-md-3">
                            <h4>Lọc loại </h4>
                            <FormControl size="small" className="w-100">
                                <Select
                                    value={showBysetCatBy}
                                    onChange={(e) => setCatBy(e.target.value)}
                                    displayEmpty
                                    inputProps={{ 'aria-label': 'Without label' }}
                                    className="w-100"
                                >
                                    <MenuItem value="">
                                        <em>None</em>
                                    </MenuItem>
                                    <MenuItem value={10}>Ten</MenuItem>
                                    <MenuItem value={20}>Twenty</MenuItem>
                                    <MenuItem value={30}>Thirty</MenuItem>
                                </Select>
                            </FormControl>
                        </div>
                    </div>
                    <div className="table-responsive mt-3">
                        <table className="table table-bordered v-align">
                            <thead className="thead-dark">
                                <tr>
                                    <th>UID</th>
                                    <th>Sản phẩm</th>
                                    <th>Loại</th>
                                    <th>Hãng</th>
                                    <th>Giá</th>
                                    <th>Tồn kho</th>
                                    <th>Rating</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    Array.isArray(productList) && productList.length > 0 ? (
                                        productList.map((item, index) => {
                                            return (
                                                <tr key={index}>
                                                    <td>
                                                        <div className="d-flex align-items-center">
                                                            <Checkbox {...label} /> <span>#{(currentPage - 1) * perPage + index + 1}</span>
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <div className="d-flex align-items-center productBox">
                                                            <div className="imgWrapper">
                                                                <div className="img">
                                                                    <img src={`${context.baseUrl}uploads/${item.images[0]}`} className="w-100" />
                                                                </div>
                                                            </div>
                                                            <div className="info">
                                                                <h6>{item.name} </h6>
                                                                <p>{item.description} </p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td>{item.category.name}</td>
                                                    <td>{item.brand}</td>
                                                    <td>
                                                        <span className="new text-danger ">{item.oldprice?.toLocaleString('vi-VN')}</span>
                                                        <del className="old">{item.price?.toLocaleString('vi-VN')}</del>
                                                    </td>
                                                    <td>{item.countInStock}</td>
                                                    <td><Rating name="read-only" defaultValue={item.rating} precision={0.5} size="smail" readOnly /></td>

                                                    <td>
                                                        <div className="actions d-flex align-items-center ">
                                                            <Link to="/product/Details">
                                                                <Button className="secondary" color="secondary"><FaEye /></Button>
                                                            </Link>
                                                            <Button className="success" color="success"><FaPencilAlt /></Button>
                                                            <Button className="error" color="error" onClick={() => confirmDeleteProduct(item._id)}><MdDelete /></Button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })
                                    ) : (
                                        <tr>
                                            <td colSpan="8" className="text-center">Không có sản phẩm nào.</td>
                                        </tr>
                                    )
                                }
                            </tbody>



                        </table>

                        <div className="d-flex tableFooter">
                            <p>
                                Hiển thị <b>{(currentPage - 1) * perPage + 1}</b> đến <b>{(currentPage - 1) * perPage + productList.length}</b>
                            </p>

                            <Pagination
                                className="pagination"
                                count={totalPages}
                                page={currentPage}
                                onChange={handlePageChange}
                                color="primary"
                                showFirstButton
                                showLastButton
                            />
                        </div>
                    </div>
                </div>
            </div>
            <Dialog open={confirmDelete} onClose={() => setConfirmDelete(false)}>
                <DialogTitle>Xác nhận xóa</DialogTitle>
                <DialogContent>
                    <p>Bạn có chắc chắn muốn xóa sản phẩm này không?</p>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setConfirmDelete(false)} color="primary">Hủy</Button>
                    <Button onClick={deleteProduct} color="secondary">Xóa</Button>
                </DialogActions>
            </Dialog>
        </>

    )
}
export default Dashboard;