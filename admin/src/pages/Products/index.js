import DashboardBox from "../Dashboard/components/DashboardBox";
import { FaUser } from "react-icons/fa";
import { IoMdCart } from "react-icons/io";
import { MdShoppingBag } from "react-icons/md";
import { GiStarsStack } from "react-icons/gi";

import MenuItem from '@mui/material/MenuItem';
import { use, useContext, useEffect, useState } from "react";

import Button from '@mui/material/Button';
import React from "react";
import { Breadcrumbs, Checkbox, Rating } from "@mui/material";
import HomeIcon from '@mui/icons-material/Home';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { styled } from "@mui/material/styles";
import Chip from "@mui/material/Chip";

import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { FaEye } from "react-icons/fa";
import { FaPencilAlt } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import Pagination from '@mui/material/Pagination';
import { Link } from "react-router-dom";
import { deleteData, fetchDataFromApi } from "../../utils/api";
import { MyContext } from "../../App";
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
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
const Products = () => {
    const [showBysetCatBy, setCatBy] = useState('');
    const [showBy, setshowBy] = useState('');
    const ITEM_HEIGHT = 48;
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);

    const [productList, setProductList] = useState([]);
    const context = useContext(MyContext);
    const [confirmDelete, setConfirmDelete] = useState(false);
    const [deleteId, setDeleteId] = useState(null);

    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const perPage = 10;
    const confirmDeleteProduct = (id) => {
        setDeleteId(id);
        setConfirmDelete(true); // Hiển thị hộp thoại xác nhận xóa
    };


    const label = { inputProps: { 'aria-label': 'Checkbox demo' } };
    useEffect(() => {
        window.scrollTo(0, 0);
        fetchDataFromApi(`/api/products?page=${currentPage}`).then((res) => {
            setProductList(res.productList);
            setTotalPages(res.totalPages);
        });
    }, [currentPage]);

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
    // const handleClick = (event) => {
    //     setAnchorEl(event.currentTarget);
    // };
    // const handleClose = () => {
    //     setAnchorEl(null);
    // };



    return (
        <>
            <div className="right-content w-100">
                <div className="card shadow border-0 w-100 flex-row p-4">
                    <h5 className="mb-0">Product List</h5>
                    <Breadcrumbs aria-label="breadcrumb" className="ml-auto breadcrumbs_">
                        <StyledBreadcrumb component="a" href="#" label="Dashboard" icon={<HomeIcon fontSize="small" />} />
                        <StyledBreadcrumb label="Products" deleteIcon={<ExpandMoreIcon />} />
                    </Breadcrumbs>
                </div>

                <div className="card shadow border-0 p-3 mt-4">
                    <h3 className="hd">Danh sách sản phẩm</h3>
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
                                        <em value={null}>None</em>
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
                                    {context.catData?.length !== 0 &&
                                        context.catData.map((cat, index) => (
                                            <MenuItem className="text-capitalize" value={cat._id
                                            } key={index}>
                                                {cat.name}
                                            </MenuItem>
                                        ))
                                    }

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
                                    <th>Danh mục</th>
                                    <th>Danh mục con</th>
                                    <th>Hãng</th>
                                    <th>Giá</th>
                                    <th>Tồn kho</th>
                                    <th>Rating</th>
                                    <th>Giảm giá</th>
                                    <th>Hương vị sản phẩm</th>
                                    <th>Khối lượng sản phẩm</th>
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
                                                    <td>{item.category?.name || "không có danh mục"}</td>
                                                    <td>{item.subCat?.subCat || "không có danh mục con"}</td>
                                                    <td>{item.brand}</td>
                                                    <td>
                                                        <span className="new text-danger ">{item.oldprice?.toLocaleString('vi-VN')}</span>
                                                        <del className="old">{item.price?.toLocaleString('vi-VN')}</del>
                                                    </td>
                                                    <td>{item.countInStock}</td>
                                                    <td><Rating name="read-only" defaultValue={item.rating} precision={0.5} size="smail" readOnly /></td>
                                                    <td>{item.discount}</td>
                                                    <td>{item.productWeight}</td>
                                                    <td>{item.productFlavor}</td>
                                                    <td>
                                                        <div className="actions d-flex align-items-center ">
                                                            <Link to="/product/Details">
                                                                <Button className="secondary" color="secondary"><FaEye /></Button>
                                                            </Link>
                                                            <Link to={`/product/edit/${item._id}`}>
                                                                <Button className="success" color="success"><FaPencilAlt /></Button>
                                                            </Link>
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
export default Products;