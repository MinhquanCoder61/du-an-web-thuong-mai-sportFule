import { Breadcrumbs, CircularProgress } from "@mui/material";
import HomeIcon from '@mui/icons-material/Home';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { styled } from "@mui/material/styles";
import Chip from "@mui/material/Chip";
import Button from '@mui/material/Button';
import { useContext, useEffect, useState } from "react";
import { FaCloudUploadAlt, FaImages } from "react-icons/fa";
import { fetchDataFromApi, postData, putData } from "../../utils/api";
import { Navigate, useNavigate } from "react-router-dom";

import { Link, useParams } from "react-router-dom";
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

const EditCategory = () => {
    const [formFields, setFormFields] = useState({
        name: '',
        subCat: '',
        images: [],
        color: ''
    });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState({
        name: '',
        color: ''
    });
    const [files, setFiles] = useState([]);
    const [uploadedImages, setUploadedImages] = useState([]);

    let { id } = useParams();
    const navigate = useNavigate();
    const context = useContext(MyContext);

    // Lấy dữ liệu danh mục để chỉnh sửa
    useEffect(() => {
        fetchDataFromApi(`/api/category/${id}`).then((res) => {
            setFormFields({
                name: res.name,
                subCat:res.subCat,
                color: res.color
            });
            setUploadedImages(res.images || []);  // Lưu ảnh đã có từ API
        });
    }, [id]);

    const changeInput = (e) => {
        const { name, value } = e.target;
        setFormFields((prevState) => ({
            ...prevState,
            [name]: value,
        }));
    };

    const onChangeFile = async (e, apiEndPoint) => {
        try {
            const imgArr = [];
            const files = e.target.files;
            const fd = new FormData();
            const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg'];
            let hasInvalidFile = false;

            for (let i = 0; i < files.length; i++) {
                const file = files[i];

                if (allowedTypes.includes(file.type)) {
                    fd.append('images', file);
                    imgArr.push(file);
                } else {
                    hasInvalidFile = true;
                }
            }

            if (imgArr.length > 0) {
                // Cập nhật state chỉ với ảnh mới, xóa ảnh cũ
                setFiles(imgArr);
                postData(apiEndPoint, fd).then((res) => {
                    // Chỉ lưu ảnh mới, ảnh cũ sẽ bị thay thế
                    setUploadedImages(imgArr);
                });
            }

            if (hasInvalidFile) {
                alert('Có một số file không hợp lệ. Chỉ hỗ trợ file PNG, JPG và JPEG.');
            }
        } catch (error) {
            console.log(error);
        }
    };

    const editCategory = (e) => {
        e.preventDefault();
        setIsLoading(true);
        const fd = new FormData();

        // Append dữ liệu không phải file vào FormData
        fd.append('name', formFields.name);
        fd.append('color', formFields.color);
        fd.append('subCat', formFields.subCat);

        // Nếu có ảnh mới, thêm vào FormData
        if (files && files.length > 0) {
            files.forEach((file) => {
                fd.append('images', file);
            });
        }

        // Kiểm tra dữ liệu
        const newError = {
            name: formFields.name ? '' : 'Vui lòng nhập tên danh mục',
            color: formFields.color ? '' : 'Vui lòng nhập màu',
        };
        setError(newError);

        if (newError.name || newError.color) {
            setIsLoading(false);
            return;
        }

        // Gửi dữ liệu đến API
        putData(`/api/category/${id}`, fd)
            .then((res) => {
                alert('Sửa thành công');
                setIsLoading(false);
                navigate('/category');
            })
            .catch((err) => {
                alert('Sửa thất bại');
                setIsLoading(false);
                console.error('Error updating category:', err);
            });
    };


    return (
        <>
            <div className="right-content w-100">
                <div className="card shadow border-0 w-100 flex-row p-4 ">
                    <h5 className="mb-0">Sửa danh mục</h5>
                    <Breadcrumbs aria-label="breadcrumb" className="ml-auto breadcrumbs_">
                        <StyledBreadcrumb component="a" href="#" label="Dashboard" icon={<HomeIcon fontSize="small" />} />
                        <StyledBreadcrumb component="a" href="#" label="category" deleteIcon={<ExpandMoreIcon />} />
                        <StyledBreadcrumb component="a" href="#" label="Add a category" deleteIcon={<ExpandMoreIcon />} />
                    </Breadcrumbs>
                </div>
                <form className="form" onSubmit={editCategory}>

                    <div className="row">
                        <div className="col-sm-9">
                            <div className="card p-4 mt-0">
                                <div className="form-group">
                                    <h6>Tên danh mục</h6>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formFields.name}
                                        onChange={changeInput}
                                        className={error.name ? 'input-error' : ''}
                                    />
                                    {error.name && <p className="error-message">{error.name}</p>}
                                </div>

                                <div className="form-group">
                                    <h6>Danh mục con</h6>
                                    <input
                                        type="text"
                                        name="subCat"
                                        value={formFields.subCat}
                                        onChange={changeInput}
                                     
                                    />
                                    
                                </div>
                                <div className="form-group">
                                    <h6>Màu</h6>
                                    <input
                                        type="text"
                                        name="color"
                                        value={formFields.color}
                                        onChange={changeInput}
                                        className={error.color ? 'input-error' : ''}
                                    />
                                    {error.color && <p className="error-message">{error.color}</p>}
                                </div>

                            </div>
                            <div className="card p-4 mt-0">
                                <div className="imagesUploadSec">
                                    <h5 className="mb-4">Tải ảnh sản phẩm</h5>
                                    <div className="imgUploadBox d-flex align-items-center">
                                        {uploadedImages.length > 0 && uploadedImages.map((img, index) => (
                                            <div className="uploadBox" key={index}>
                                                <img
                                                    src={
                                                        typeof img === 'string'
                                                            ? `${context.baseUrl}uploads/${img}` // Đường dẫn đầy đủ từ server
                                                            : URL.createObjectURL(img)          // Xử lý ảnh mới được tải lên (local preview)
                                                    }
                                                    alt={`Uploaded ${index}`}
                                                    className="w-100"
                                                />
                                            </div>
                                        ))}


                                        <div className="uploadBox">
                                            <input type="file"
                                                multiple onChange={(e) => onChangeFile(e, '/api/category/upload')} />
                                            <div className="info">
                                                <FaImages />
                                                <h5>tải ảnh lên</h5>
                                            </div>
                                        </div>
                                    </div>
                                    <br />
                                    <Button type="submit" className="btn-red btn-lg btn-big w-100" disabled={isLoading}>
                                        <FaCloudUploadAlt />
                                        &nbsp;
                                        {isLoading ? "Đang tải..." : "sửa danh mục"}
                                        {isLoading && <CircularProgress color="inherit" className="ml-3 loader" />}
                                    </Button>

                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </>
    );
};

export default EditCategory;
