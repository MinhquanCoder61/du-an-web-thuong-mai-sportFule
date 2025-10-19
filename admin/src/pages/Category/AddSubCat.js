import React, { useContext, useEffect, useState } from "react";
import { Breadcrumbs, CircularProgress } from "@mui/material";
import HomeIcon from '@mui/icons-material/Home';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { styled } from "@mui/material/styles";
import Chip from "@mui/material/Chip";
import { MyContext } from "../../App";
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import Select from '@mui/material/Select';
import { FaCloudUploadAlt } from "react-icons/fa";
import { fetchDataFromApi, postData } from "../../utils/api";
import { Navigate, useNavigate } from "react-router-dom";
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

const AddSubCat = () => {
    const [categoryVal, setcategoryVal] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [formFields, setFormFields] = useState({
        category: '',
        subCat: ''
    });

    const context = useContext(MyContext);
    const handleChangeCategory = (e) => {
        setcategoryVal(e.target.value);
        setFormFields(() => ({
            ...formFields,
            category: e.target.value
        }));

    };

    const inputChange = (e) => {
        setFormFields(() => ({
            ...formFields,
            [e.target.name]: e.target.value
        }))
    };
    const navigate = useNavigate();
 
    const addSubCat = (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('category', formFields.category);
        formData.append('subCat', formFields.subCat);

        console.log('FormData content:');
        for (let pair of formData.entries()) {
            console.log(pair[0], pair[1]);
        }

        postData('/api/subCat/create', formFields)
            .then((res) => {
                alert('Thêm thành công');
                setIsLoading(false);
                setFormFields({ category: '', subCat: '' });
                navigate('/subcategory')
            })
            .catch((err) => {
                const errorMessage = err?.response?.data?.message || 'Thêm thất bại';
                alert(errorMessage);
                setIsLoading(false);
                console.error('Error adding subcategory:', err);
            });


    };
    return (
        <div className="right-content w-100">
            <div className="card shadow border-0 w-100 flex-row p-4 mt-2">
                <h5 className="mb-0">Thêm danh mục</h5>
                <Breadcrumbs aria-label="breadcrumb" className="ml-auto breadcrumbs_">
                    <StyledBreadcrumb component="a" href="#" label="Dashboard" icon={<HomeIcon fontSize="small" />} />
                    <StyledBreadcrumb component="a" href="#" label="subCategory" deleteIcon={<ExpandMoreIcon />} />
                    <StyledBreadcrumb component="a" href="#" label="Add a subcategory" deleteIcon={<ExpandMoreIcon />} />
                </Breadcrumbs>
            </div>
            <form className="form" onSubmit={addSubCat} >
                <div className="row">
                    <div className="col-sm-9">
                        <div className="card p-4 mt-0">
                            <div className="row">
                                <div className="col">
                                    <div className="form-group">
                                        <h6>Danh mục</h6>
                                        <Select
                                            value={categoryVal}
                                            onChange={handleChangeCategory}
                                            displayEmpty
                                            inputProps={{ 'aria-label': 'Without label' }}
                                            className="w-100"
                                            name="category"
                                        >
                                            <MenuItem value="">
                                                <em>None</em>
                                            </MenuItem>
                                            {
                                                context.catData?.length !== 0 && context.catData?.map((cat, index) => {
                                                    return (
                                                        <MenuItem
                                                            className="text-capitalize"
                                                            value={cat._id} key={index}>{cat.name}</MenuItem>
                                                    )
                                                })
                                            }
                                        </Select>
                                    </div>
                                </div>
                                <div className="col">
                                    <div className="form-group">
                                        <h6>DANH MỤC CON   </h6>
                                        <input type="text" value={formFields.subCat} name="subCat" onChange={inputChange} />
                                    </div>

                                </div>
                            </div>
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
            </form>
        </div>
    )
}
export default AddSubCat