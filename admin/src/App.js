import { BrowserRouter, Route, Routes } from 'react-router-dom';
import "bootstrap/dist/css/bootstrap.min.css"
import './App.css';
import Dashboard from './pages/Dashboard';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import { createContext, useEffect, useState } from 'react';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import Products from './pages/Products';
import ProductDetails from './pages/Products/ProductDetails';
import ProductUpload from './pages/Products/AddProduct';
import CategoryAdd from './pages/Category/AddCategory'
import Category from './pages/Category/categoryList';
import EditCategory from './pages/Category/EditCategory';
import EditProduct from './pages/Products/EditProduct';
import { fetchDataFromApi } from './utils/api';
import AddSubCat from './pages/Category/AddSubCat';
import SubCategory from './pages/Category/subCategoryList';
import EditSubCat from './pages/Category/EditSubCat';
import Orders from './pages/Order';
const MyContext = createContext();
function App() {
  const [catData, setCatData] = useState([]);
  const [subCatData, setSubCatData] = useState([]);
  const [isToggleSidebar, setIsToggleSidebar] = useState(false);
  const [isLogin, setIsLogin] = useState(false);
  const [isHideSidebarAndHeader, setisHideSidebarAndHeader] = useState(false);

  const [baseUrl, setBaseUrl] = useState("http://localhost:4000/");
  const [user, setUser] = useState({
    name: "",
    email: "",
    userID:""
  })
  useEffect(() => {
    fetchCategory();
    fetchSubCategory();
  }, []);

  const fetchCategory = () => {
    fetchDataFromApi('/api/category')
      .then(response => {
        console.log(response);
        setCatData(response.categoryList || []); // Gán danh sách danh mục vào state
      })
      .catch(err => console.error("Error fetching categories:", err));
  }
  const fetchSubCategory = () => {
    fetchDataFromApi('/api/subCat')
      .then(response => {
        console.log(response);
        setSubCatData(response.SubCategoryList || []); // Gán danh sách danh mục vào state
      })
      .catch(err => console.error("Error fetching categories:", err));
  }

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsLogin(true);
      const userData = JSON.parse(localStorage.getItem("user"));
      setUser(userData);  // Đảm bảo bạn đọc đúng dữ liệu
    } else {
      setIsLogin(false);
    }
  }, []);  // Không cần phụ thuộc vào `isLogin` để tránh lặp vô hạn
 

  const values = {
    isToggleSidebar,
    setIsToggleSidebar,
    isLogin,
    setIsLogin,
    isHideSidebarAndHeader,
    setisHideSidebarAndHeader,
    baseUrl,
    catData,
    fetchCategory,
    subCatData,
    fetchSubCategory,
    user,
    setUser,
    
  }


  return (
    <BrowserRouter>
      <MyContext.Provider value={values}>
        {
          isHideSidebarAndHeader !== true &&
          <Header />
        }

        <div className='main d-flex'>
          {
            isHideSidebarAndHeader !== true &&
            <div className={`sidebarWrapper ${isToggleSidebar === true ? 'toggle' : ''}`}>
              <Sidebar />
            </div>
          }

          <div className={`content ${isHideSidebarAndHeader === true && 'full'} ${isToggleSidebar === true ? 'toggle' : ''}`}>
            <Routes>
              <Route path='/' exact={true} element={<Dashboard />} />
              <Route path='/dashboard' exact={true} element={<Dashboard />} />
              <Route path='/login' exact={true} element={<Login />} />
              <Route path='/signUp' exact={true} element={<SignUp />} />
              <Route path='/product' exact={true} element={<Products />} />
              <Route path='/product/details' exact={true} element={<ProductDetails />} />
              <Route path='/product/upload' exact={true} element={<ProductUpload />} />
              <Route path='/product/edit/:id' exact={true} element={<EditProduct />} />
              <Route path='/category' exact={true} element={<Category />} />
              <Route path='/category/add' exact={true} element={<CategoryAdd />} />
              <Route path='/category/edit/:id' exact={true} element={<EditCategory />} />
              <Route path='/subcategory' exact={true} element={<SubCategory />} />
              <Route path='/subcategory/add' exact={true} element={<AddSubCat />} />
              <Route path='/subcategory/edit/:id' exact={true} element={<EditSubCat />} />
              <Route path='/orders' exact={true} element={<Orders />} />
            </Routes>
          </div>
        </div>
      </MyContext.Provider>

    </BrowserRouter>
  );
}

export default App;
export { MyContext };
