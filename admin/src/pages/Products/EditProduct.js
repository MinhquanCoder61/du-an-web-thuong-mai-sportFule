import { Breadcrumbs, CircularProgress } from "@mui/material";
import HomeIcon from '@mui/icons-material/Home';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { styled } from "@mui/material/styles";
import Chip from "@mui/material/Chip";
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import Select from '@mui/material/Select';
import { useContext, useEffect, useRef, useState } from "react";
import Rating from '@mui/material/Rating';
import { FaCloudUploadAlt } from "react-icons/fa";
import { fetchDataFromApi, postData, putData } from "../../utils/api";
import { MyContext } from "../../App";
import { useNavigate } from "react-router-dom";
import { FaImages } from "react-icons/fa";
import { Link, useParams } from "react-router-dom";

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
const EditProduct = () => {
    const [catData, setCatData] = useState([]);
    const [product, setProduct] = useState(null);
    const [categoryVal, setcategoryVal] = useState('');
    const [subCatVal, setSubCatVal] = useState('');
    const [ProductFlavor, setProductFlavor] = useState('');
    const [productWeight, setProductWeight] = useState('');
    const [ratingsValue, setRatingValue] = useState(1);
    const [isFeaturedValue, setisFeaturedValue] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [files, setFiles] = useState([]);
    const [uploadedImages, setUploadedImages] = useState([]);
    const history = useNavigate();
    const [formFields, setFormFields] = useState({
        name: '',
        subCat: '',
        description: '',
        brand: '',
        price: null,
        oldprice: null,
        catName:'',
        subCatId:'',
        category: '',
        countInStock: null,
        rating: null,
        isFeatured: false,
        discount: 0,
        productWeight: '',
        productFlavor: ''
    })
    const [error, setError] = useState({
        name: '',
        description: '',
        brand: '',
        price: null,
        oldprice: null,
        category: '',
        countInStock: null,
        rating: null,
        isFeatured: false,
    });
    let { id } = useParams();
    const productImages = useRef();
    const context = useContext(MyContext);

    const selectCat1=(cat)=>{
        formFields.catName=cat;
    }


    useEffect(() => {

        setCatData(context.catData);


        fetchDataFromApi(`/api/products/${id}`)
            .then((res) => {
                console.log("Sản phẩm từ API:", res);
                setFormFields({
                    name: res.name,
                    subCat: res.subCat,
                    description: res.description,
                    brand: res.brand,
                    price: res.price,
                    catName:res.catName,
                    subCatId:res.subCatId,
                    oldprice: res.oldprice,
                    category: res.category._id,
                    countInStock: res.countInStock,
                    rating: res.rating,
                    isFeatured: res.isFeatured,
                    discount: res.discount,
                    productWeight: res.productWeight,
                    productFlavor: res.productFlavor
                });
                setUploadedImages(res.images || []); // Lưu ảnh đã có từ API
                setRatingValue(res.rating);
                setcategoryVal(res.category._id);
                setSubCatVal(res.subCat);
                setisFeaturedValue(res.isFeatured);
                setProductFlavor(res.productFlavor);
                setProductWeight(res.productWeight);
            })
            .catch(err => console.error("Error fetching product:", err));
    }, [id]);
    console.log("categoryVal:", categoryVal); // Phải là ID
    console.log("catData:", catData); // Phải chứa danh sách các object có _id
    console.log("SubcategoryVal:", subCatVal);
    const handleChangeCategory = (e) => {
        const selectedCategoryId = e.target.value; // Đây phải là một chuỗi
        console.log("Danh mục được chọn:", selectedCategoryId);
    
        setcategoryVal(selectedCategoryId); // Đảm bảo đây chỉ là chuỗi ObjectId
    
        setFormFields((prev) => ({
            ...prev,
            category: selectedCategoryId, // Lưu chuỗi ObjectId
        }));
    };
    
    const handleChangeSubCategory = (e) => {
        const selectedSubCategoryId = e.target.value; // Chọn ID duy nhất của danh mục con
        console.log("Danh mục con được chọn:", selectedSubCategoryId);

        setSubCatVal(selectedSubCategoryId); // Lưu giá trị duy nhất vào state

        setFormFields((prev) => ({
            ...prev,
            subCat: selectedSubCategoryId, // Lưu ID duy nhất (ObjectId) vào formFields
        }));
        formFields.subCatId = e.target.value;
    };


    const handleChangeisFeaturedValue = (e) => {
        setisFeaturedValue(e.target.value);
        setFormFields(() => ({
            ...formFields,
            isFeatured: e.target.value
        }));
    }

    const handleChangeisProductFlavor = (e) => {
        setProductFlavor(e.target.value);
        setFormFields(() => ({
            ...formFields,
            productFlavor: e.target.value
        }));
    };
    const handleChangeProductWeight = (e) => {
        setProductWeight(e.target.value);
        setFormFields(() => ({
            ...formFields,
            productWeight: e.target.value
        }));
    }


    const inputChange = (e) => {
        setFormFields(() => ({
            ...formFields,
            [e.target.name]: e.target.value
        }))
    }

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


    const editProduct = (e) => {
        e.preventDefault();
        setIsLoading(true);
        const fd = new FormData();
       
        // Append dữ liệu không phải file vào FormData
        fd.append('name', formFields.name);
        fd.append('subCat', formFields.subCat);
        fd.append('description', formFields.description);
        fd.append('brand', formFields.brand);
        fd.append('price', formFields.price);
        fd.append('oldprice', formFields.oldprice);
        fd.append('catName', formFields.catName);
        fd.append('subCatId', formFields.subCatId);
        fd.append('category', formFields.category);
        fd.append('countInStock', formFields.countInStock);
        fd.append('rating', formFields.rating);
        fd.append('isFeatured', formFields.isFeatured);
        fd.append('discount', formFields.discount);
        fd.append('productWeight', formFields.productWeight);
        fd.append('productFlavor', formFields.productFlavor);

        // Nếu có ảnh mới, thêm vào FormData
        if (files && files.length > 0) {
            files.forEach((file) => {
                fd.append('images', file);
            });
        }

        // Kiểm tra dữ liệu
        const newError = {
            name: formFields.name ? '' : 'Please enter product name',
            description: formFields.description ? '' : 'Please enter description',
            brand: formFields.brand ? '' : 'Please enter brand',
            price: formFields.price ? '' : 'Please enter price',
            countInStock: formFields.countInStock ? '' : 'Please enter stock count',
        };
        setError(newError);

        if (newError.name || newError.color) {
            setIsLoading(false);
            return;
        }


        // Gửi dữ liệu đến API
        putData(`/api/products/${id}`, fd)
            .then((res) => {
                alert('Sửa thành công');
                setIsLoading(false);
                history('/product');
            })
            .catch((err) => {
                alert('Sửa thất bại');
                setIsLoading(false);
                console.error('Error updating product:', err);
            });
    };





    return (
        <>
            <div className="right-content w-100">
                <div className="card shadow border-0 w-100 flex-row p-4">
                    <h5 className="mb-0">Product Upload</h5>
                    <Breadcrumbs aria-label="breadcrumb" className="ml-auto breadcrumbs_">
                        <StyledBreadcrumb
                            component="a"
                            href="#"
                            label="Dashboard"
                            icon={<HomeIcon fontSize="small" />}
                        />
                        <StyledBreadcrumb
                            component="a"
                            href="#"
                            label="Products"
                            deleteIcon={<ExpandMoreIcon />}
                        />
                        <StyledBreadcrumb
                            component="a"
                            href="#"
                            label="Product Upload   "
                            deleteIcon={<ExpandMoreIcon />}
                        />
                    </Breadcrumbs>
                </div>
                <form className="form" onSubmit={editProduct} enctype="multipart/form-data">
                    <div className="row">
                        <div className="col-sm-12">
                            <div className="card p-4 mt-0">
                                <h5 className="mb-4">Thông tin cơ bản</h5>
                                <div className="form-group">
                                    <h6>TÊN SẢN PHẨM</h6>
                                    <input type="text" name="name" value={formFields.name} onChange={inputChange} className={error.name ? "error-input" : ""} />
                                    {error.name && <p className="error-message">{error.name}</p>}
                                </div>
                                <div className="form-group">
                                    <h6>MÔ TẢ </h6>
                                    <textarea rows={5} cols={10} value={formFields.description} name="description" onChange={inputChange} className={error.description ? "error-input" : ""} />
                                    {error.description && <p className="error-message">{error.description}</p>}
                                </div>
                                <div className="row">
                                    <div className="col">
                                        <div className="form-group">
                                            <h6>LOẠI</h6>
                                            <Select
                                                value={categoryVal}  // Nếu không có giá trị, sẽ hiển thị rỗng
                                                onChange={handleChangeCategory}
                                                displayEmpty
                                                inputProps={{ 'aria-label': 'Without label' }}
                                                className="w-100"
                                            >
                                                <MenuItem value="">
                                                    <em>None</em>
                                                </MenuItem>
                                                {
                                                    context.catData?.length !== 0 && context.catData?.map((cat, index) => {
                                                        return (
                                                            <MenuItem
                                                                className="text-capitalize"
                                                                value={cat._id} onClick={()=>selectCat1(cat.name)} key={index}>{cat.name}</MenuItem>
                                                        )
                                                    })
                                                }
                                            </Select>



                                        </div>
                                    </div>
                                    <div className="col">
                                        <div className="form-group">
                                            <h6>Danh mục con</h6>
                                            <Select
                                                value={subCatVal} // Nếu không có giá trị, sẽ hiển thị rỗng
                                                onChange={handleChangeSubCategory}
                                                displayEmpty
                                                inputProps={{ 'aria-label': 'Without label' }}
                                                className="w-100"
                                            >
                                                <MenuItem value="">
                                                    <em>None</em>
                                                </MenuItem>
                                                {
                                                    context.subCatData?.length !== 0 && context.subCatData?.map((subCat, index) => {
                                                        return (
                                                            <MenuItem
                                                                className="text-capitalize"
                                                                value={subCat._id} key={index}>{subCat.subCat}</MenuItem>
                                                        )
                                                    })
                                                }
                                            </Select>
                                        </div>
                                    </div>
                                    <div className="col">
                                        <div className="form-group">
                                            <h6>GIÁ  </h6>
                                            <input type="text" value={formFields.price} name="price" onChange={inputChange} className={error.price ? "error-input" : ""} />
                                        </div>
                                        {error.price && <p className="error-message">{error.price}</p>}
                                    </div>
                                </div>
                                <div className="row">

                                    <div className="col">
                                        <div className="form-group">
                                            <h6>GIÁ CỦ </h6>
                                            <input type="text" name="oldprice" value={formFields.oldprice} onChange={inputChange} className={error.oldprice ? "error-input" : ""} />
                                            {error.oldprice && <p className="error-message">{error.old}</p>}
                                        </div>
                                    </div>
                                    <div className="col">
                                        <div className="form-group">
                                            <h6 className="text-uppercase">Nỗi bật</h6>
                                            <Select
                                                value={isFeaturedValue}
                                                onChange={handleChangeisFeaturedValue}
                                                displayEmpty
                                                inputProps={{ 'aria-label': 'Without label' }}
                                                className="w-100"
                                            >
                                                <MenuItem value="">
                                                    <em>None</em>
                                                </MenuItem>
                                                <MenuItem value={true}>true</MenuItem>
                                                <MenuItem value={false}>false</MenuItem>

                                            </Select>
                                        </div>
                                    </div>
                                    <div className="col">
                                        <div className="form-group">
                                            <h6>Tồn kho</h6>
                                            <input type="text" name="countInStock" value={formFields.countInStock} onChange={inputChange} />
                                        </div>
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="col-md-4">
                                        <div className="form-group">
                                            <h6>HÃNG</h6>
                                            <input type="text" name="brand" value={formFields.brand} onChange={inputChange} />
                                            {/* <Select
                                                value="sdsdsd"
                                        
                                           
                                                inputProps={{ 'aria-label': 'Without label' }}
                                                className="w-100"
                                            >
                                                <MenuItem value="">
                                                    <em>None</em>
                                                </MenuItem>
                                                <MenuItem value={10}>Ten</MenuItem>
                                                <MenuItem value={20}>Twenty</MenuItem>
                                                <MenuItem value={30}>Thirty</MenuItem>
                                            </Select> */}
                                        </div>
                                    </div>
                                    <div className="col-md-4">
                                        <div className="form-group">
                                            <h6>GIẢM GIÁ </h6>
                                            <input type="text" name="discount" value={formFields.discount} onChange={inputChange} />

                                        </div>
                                    </div>
                                    <div className="col-md-4">
                                        <div className="form-group">
                                            <h6>RATING </h6>
                                            <Rating
                                                name="simple-controlled"
                                                value={ratingsValue}
                                                onChange={(e, newValue) => {
                                                    setRatingValue(newValue);
                                                    setFormFields(() => ({
                                                        ...formFields,
                                                        rating: newValue
                                                    }));
                                                }}
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="col">
                                        <div className="form-group">
                                            <h6 className="text-uppercase">Hương vị sản phẩm</h6>
                                            <Select
                                                value={ProductFlavor}
                                                onChange={handleChangeisProductFlavor}
                                                displayEmpty
                                                inputProps={{ 'aria-label': 'Without label' }}
                                                className="w-100"
                                            >
                                                <MenuItem value="">
                                                    <em>None</em>
                                                </MenuItem>
                                                <MenuItem value={'Chocolate Peanut Butter'}>Chocolate Peanut Butter
                                                </MenuItem>
                                                <MenuItem value={'Chocolate Banana'}>Chocolate Banana</MenuItem>
                                                <MenuItem value={'Strawberry Cream'}>Strawberry Cream</MenuItem>
                                                <MenuItem value={'Peach Mango'}>Peach Mango</MenuItem>
                                                <MenuItem value={'Salted Caramel'}>Salted Caramel</MenuItem>
                                                <MenuItem value={'Vanilla Milkshake'}>Vanilla Milkshake</MenuItem>

                                            </Select>
                                        </div>
                                    </div>
                                    <div className="col">
                                        <div className="form-group">
                                            <h6 className="text-uppercase">Khối lượng sản phẩm</h6>
                                            <Select
                                                value={productWeight}
                                                onChange={handleChangeProductWeight}
                                                displayEmpty
                                                inputProps={{ 'aria-label': 'Without label' }}
                                                className="w-100"
                                            >
                                                <MenuItem value="">
                                                    <em>None</em>
                                                </MenuItem>
                                                <MenuItem value={'1kg'}>1kg</MenuItem>
                                                <MenuItem value={'2kg'}>2kg</MenuItem>
                                                <MenuItem value={'3kg'}>3kg</MenuItem>
                                                <MenuItem value={'5kg'}>5kg</MenuItem>
                                                <MenuItem value={'7.5kg'}>7.5kg</MenuItem>
                                                <MenuItem value={'10kg'}>10kg</MenuItem>
                                                <MenuItem value={'12.5kg'}>12.5kg</MenuItem>
                                                <MenuItem value={'15kg'}>15kg</MenuItem>
                                                <MenuItem value={'20kg'}>20kg</MenuItem>
                                                <MenuItem value={'25kg'}>25kg</MenuItem>
                                                <MenuItem value={'30kg'}>30kg</MenuItem>
                                                <MenuItem value={'50kg'}>50kg</MenuItem>

                                            </Select>
                                        </div>
                                    </div>
                                </div>



                            </div>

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
                                        multiple onChange={(e) => onChangeFile(e, '/api/products/upload')} />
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
                </form>
            </div>

        </>
    )
}
export default EditProduct; 