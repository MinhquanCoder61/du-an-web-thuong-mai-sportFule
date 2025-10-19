import React, { useContext, useEffect, useState } from "react";
import DashboardBox from "../Dashboard/components/DashboardBox";
import { FaUser, FaPencilAlt } from "react-icons/fa";
import { IoMdCart } from "react-icons/io";
import Button from '@mui/material/Button';
import { Breadcrumbs, Checkbox, CircularProgress, Pagination } from "@mui/material";
import HomeIcon from '@mui/icons-material/Home';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { styled } from "@mui/material/styles";
import Chip from "@mui/material/Chip";
import { MdDelete } from "react-icons/md";
import { fetchDataFromApi, putData, deleteData } from "../../utils/api"; // Add the deleteData import
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { Link } from "react-router-dom";
import { MyContext } from "../../App";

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

const SubCategory = () => {
    const [subCatData, setSubCatData] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [open, setOpen] = React.useState(false);
    const perPage = 5;

    const [confirmDelete, setConfirmDelete] = useState(false);
    const [deleteId, setDeleteId] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const context = useContext(MyContext);

    const confirmDeleteCategory = (id) => {
        setDeleteId(id);
        setConfirmDelete(true); // Hiển thị hộp thoại xác nhận xóa
    };


    useEffect(() => {
        const fetchCategories = async () => {
            setIsLoading(true);
            try {
                const response = await fetchDataFromApi(`/api/subCat?page=${currentPage}`);
                console.log("API Response:", response); // Thêm dòng này
                setSubCatData(response.SubCategoryList || []);
                setTotalPages(response.totalPages || 1);
            } catch (error) {
                console.error("Error fetching Subcategories:", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchCategories();
    }, [currentPage]);
    
    

    const label = { inputProps: { 'aria-label': 'Checkbox demo' } };
    const handlePageChange = (event, value) => {
        setCurrentPage(value);  // Thay đổi trang hiện tại
    };
    const handleClose = () => {
        setOpen(false);
    };


    // Delete Category function
    const deleteCategory = () => {
        // Call the delete API
        deleteData(`/api/subCat/${deleteId}`).then(() => {
            fetchDataFromApi('/api/subCat').then((res) => {
                setSubCatData(res.SubCategoryList);
                console.log("SubCategory deleted, new data:", res);
            });
            setConfirmDelete(false); // Đóng hộp thoại sau khi xóa
        });
    };

    return (
        <>
            <div className="right-content w-100">
                <div className="card shadow border-0 w-100 flex-row p-4">
                    <h5 className="mb-0">Danh sách danh mục</h5>
                    <div className="ml-auto d-flex align-items-center">



                        <Breadcrumbs aria-label="breadcrumb" className="ml-auto breadcrumbs_">
                            <StyledBreadcrumb
                                component="a"
                                href="#"
                                label="Dashboard"
                                icon={<HomeIcon fontSize="small" />}
                            />
                            <StyledBreadcrumb
                                label="SubCategory"
                                deleteIcon={<ExpandMoreIcon />}
                            />
                        </Breadcrumbs>
                        <Link to="/subcategory/add"><Button className="btn-red ml-3 pl-5 pr-5">Thêm danh mục con</Button></Link>
                    </div>
                </div>
                <div className="row dashboardBoxWrapperRow">
                    <div className="col-md-8">
                        <div className="dashboardBoxWrapper d-flex">
                            <DashboardBox color={["#1da256", "#48d483"]} icon={<FaUser />} grow={true} />
                            <DashboardBox color={["#c012e2", "#eb64fe"]} icon={<IoMdCart />} />
                        </div>
                    </div>
                </div>
                <div className="card shadow border-0 p-3 mt-4">
                    <div className="table-responsive mt-3">
                        <table className="table table-bordered v-align">
                            <thead className="thead-dark">
                                <tr>
                                    <th>UID</th>
                                    <th>Danh mục</th>
                                    <th>Danh mục con</th>
                                    <th>Hình ảnh</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {Array.isArray(subCatData) && subCatData.length > 0 ? (
                                    subCatData.map((item, index) => (
                                        <tr key={index}>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <Checkbox {...label} /> <span>#{(currentPage - 1) * perPage + index + 1}</span> {/* Hiển thị UID chính xác với trang hiện tại */}
                                                </div>
                                            </td>
                                            <td>{item.category.name}</td>
                                         
                                            <td>{item.subCat}</td>
                                            <td>
                                                <div className="d-flex align-items-center productBox">
                                                    <div className="imgWrapper">
                                                        <div className="img">
                                                            <img
                                                                src={`${context.baseUrl}uploads/${item.category.images[0]}`}
                                                                alt={item.category.name}
                                                                className="w-100"
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <div className="actions d-flex align-items-center">
                                                    <Link to={`/subcategory/edit/${item._id}`}>
                                                        <Button className="success" color="success" >
                                                            <FaPencilAlt />
                                                        </Button>
                                                    </Link>
                                                    <Button className="error" color="error" onClick={() => confirmDeleteCategory(item._id)}>
                                                        <MdDelete />
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="text-center">
                                            Không có dữ liệu
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>

                        <div className="d-flex tableFooter">
                            {subCatData ? (
                                <p>
                                    Hiển thị <b>{(currentPage - 1) * perPage + 1}</b> đến <b>{(currentPage - 1) * perPage + subCatData.length}</b>
                                </p>
                            ) : (
                                <p>Không có dữ liệu để hiển thị</p>
                            )}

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

            {/* Confirm Delete Dialog */}
            <Dialog open={confirmDelete} onClose={() => setConfirmDelete(false)}>
                <DialogTitle>Xác nhận xóa</DialogTitle>
                <DialogContent>
                    <p>Bạn có chắc chắn muốn xóa danh mục này không?</p>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setConfirmDelete(false)} color="primary">Hủy</Button>
                    <Button onClick={deleteCategory} color="secondary">Xóa</Button>
                </DialogActions>
            </Dialog>
        </>
    );
};

export default SubCategory;
