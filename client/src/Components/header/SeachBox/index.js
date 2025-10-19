import Button from '@mui/material/Button';
import { useContext, useState } from 'react';
import { FaSearch } from "react-icons/fa";
import { fetchDataFromApi } from '../../../utils/api';
import { Mycontext } from '../../../App';
import { useNavigate } from 'react-router-dom';
const SeachBox = () => {
    const[searchFields,setSearchFields] = useState('');
    const onChangeValue=(e)=>{
        setSearchFields(e.target.value);
    }
const  navigation = useNavigate()
    const context = useContext(Mycontext)
    const searchProducts=()=>{
        fetchDataFromApi(`/api/search?q=${searchFields}`).then((res)=>{
            context.setSearchData(res);
            navigation("/search")
        })
    }
    return (
        <div className="headerSearch ml-3 mr-3">
            <input type="text" placeholder="Tìm kiếm ở đây..." onChange={onChangeValue}/>
            <Button onClick={searchProducts}><FaSearch /></Button>
        </div>
    )


}
export default SeachBox