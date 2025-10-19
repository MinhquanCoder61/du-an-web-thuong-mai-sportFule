import axios from "axios";

export const fetchDataFromApi = async(url)=>{
    try{
        const{data} = await axios.get("http://localhost:4000"+url)
        return data;
    }catch(error){
        console.log(error);
        return error;
    }
}


export const postData = async (url, formData) => {
    try {
        const { data } = await axios.post("http://localhost:4000" + url, formData)
        return data;
    } catch (error) {
        console.error(error.response?.data || error.message);
        throw error;
    }
};

export const putData = async (url, formData) => {
    try {
        const { data } = await axios.put("http://localhost:4000" + url, formData); // Sử dụng formData thay vì updatedData
        return data;
    } catch (error) {
        console.log(error);
        return error;
    }
};

export const deleteData = async (url) => {
    try {
        const { data } = await axios.delete(`http://localhost:4000${url}`);
        return data;
    } catch (error) {
        console.log(error);
        return error;
    }
};
