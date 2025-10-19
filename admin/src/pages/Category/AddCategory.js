import { Breadcrumbs, CircularProgress } from "@mui/material";
import HomeIcon from '@mui/icons-material/Home';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { styled } from "@mui/material/styles";
import Chip from "@mui/material/Chip";
import Button from '@mui/material/Button';
import { useContext, useState } from "react";
import { FaCloudUploadAlt, FaImages } from "react-icons/fa";
import { postData } from "../../utils/api";

import { Navigate, useNavigate } from "react-router-dom";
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

const AddCategory = () => {
     const context =useContext( MyContext);
    const [formFields, setFormFields] = useState({
        name: '',
        images:[],
        color: ''
    });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState({
        name: '',
        color: ''
    });
    const [files, setFiles] = useState([]);
    const [uploadedImages, setUploadedImages] = useState([]);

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
            const fd = new FormData(); // Tạo FormData để gửi file thực tế
            const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg']; // Các loại file cho phép
            let hasInvalidFile = false; // Biến để theo dõi xem có file không hợp lệ hay không

            // Lặp qua tất cả các file được chọn
            for (let i = 0; i < files.length; i++) {
                const file = files[i];

                // Kiểm tra nếu file có loại hợp lệ (png, jpg, jpeg)
                if (allowedTypes.includes(file.type)) {
                    fd.append('images', file); // Thêm file vào FormData (không phải blob URL)
                    imgArr.push(URL.createObjectURL(file)); // Tạo blob URL chỉ để xem trước ảnh
                } else {
                    hasInvalidFile = true; // Đánh dấu là có file không hợp lệ
                }
            }

            // Nếu có file hợp lệ, tiếp tục xử lý
            if (imgArr.length > 0) {
                setFiles(imgArr); // Lưu các blob URL để xem trước

                // Gửi ảnh thực tế lên API
                postData(apiEndPoint, fd).then((res) => {
                    console.log(res);
                    console.log(imgArr);
                    // Sau khi tải ảnh lên thành công, bạn có thể cập nhật lại uploadedImages nếu nhận URL từ server
                    setUploadedImages(prevImages => [...prevImages, ...imgArr]);
                });
            }

            // Hiển thị thông báo nếu có file không hợp lệ
            if (hasInvalidFile) {
                alert('Có một số file không hợp lệ. Chỉ hỗ trợ file PNG, JPG và JPEG.');
            }
        } catch (error) {
            console.log(error);
        }
    };

    const navigate = useNavigate();
    const addCategory = (e) => {
        e.preventDefault();
        setIsLoading(true);
        const fd = new FormData(); // Tạo FormData mới để gửi dữ liệu

        // Append non-file data fields to formData
        fd.append('name', formFields.name);
        fd.append('color', formFields.color);



        // Append image files from 'files' state (which stores the selected files)
        files.forEach(fileURL => {
            // Chỉ gửi file thực tế, không phải URL tạm thời
            const file = fileURL.split(',')[1]; // Tách phần dữ liệu blob nếu cần
            fd.append('images', file); // Thêm ảnh vào FormData
        });

        // Kiểm tra lỗi và cập nhật trạng thái lỗi
        const newError = {
            name: formFields.name ? '' : 'Vui lòng nhập tên danh mục',

            color: formFields.color ? '' : 'Vui lòng nhập màu',
        };

        setError(newError);

        // Nếu có lỗi, dừng lại
        if (newError.name || newError.images || newError.color) {
            setIsLoading(false);
            return;
        }

        // Gửi dữ liệu nếu không có lỗi
        postData('/api/category/create', fd)
            .then((res) => {
                alert('Thêm thành công');
                setIsLoading(false);
                console.log('Category added successfully:', res);
                setFormFields({
                    name: '',
                    color: '',
                    images: ''


                });
                setFiles([]);
                navigate('/category');
            })
            .catch((err) => {
                alert('Thêm thất bại');
                setIsLoading(false);
                console.error('Error adding category:', err);
            });
            context.fetchCategory();
    };

    return (
        <>
            <div className="right-content w-100">
                <div className="card shadow border-0 w-100 flex-row p-4">
                    <h5 className="mb-0">Thêm danh mục</h5>
                    <Breadcrumbs aria-label="breadcrumb" className="ml-auto breadcrumbs_">
                        <StyledBreadcrumb component="a" href="#" label="Dashboard" icon={<HomeIcon fontSize="small" />} />
                        <StyledBreadcrumb component="a" href="#" label="category" deleteIcon={<ExpandMoreIcon />} />
                        <StyledBreadcrumb component="a" href="#" label="Add a category" deleteIcon={<ExpandMoreIcon />} />
                    </Breadcrumbs>
                </div>
                <form className="form" onSubmit={addCategory}>
                    <div className="row">
                        <div className="col-sm-9">
                            <div className="card p-4">
                                <div className="form-group">
                                    <h6>Tên danh mục</h6>
                                    <input
                                        type="text"
                                        name="name"
                                        onChange={changeInput}
                                        value={formFields.name}
                                        className={error.name ? 'input-error' : ''}
                                    />
                                    {error.name && <p className="error-message">{error.name}</p>}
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
                                                <img src={img} alt={`Uploaded ${index}`} className="w-100" />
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
                                    <Button type="submit" className="btn-red btn-lg btn-big w-100"
                                    >
                                        <FaCloudUploadAlt />
                                        &nbsp;
                                        Đăng tải và xem
                                        {isLoading ? <CircularProgress color="inherit" className="ml-3 loader" /> : ''}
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

export default AddCategory;
