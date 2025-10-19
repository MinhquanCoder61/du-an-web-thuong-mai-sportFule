import "bootstrap/dist/css/bootstrap.min.css";
import './App.css';
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { createContext, useEffect, useState } from "react";
import axios from "axios";

import Home from "./Pages/home";
import Header from "./Components/header";
import Footer from "./Components/Footer";
import ProductModal from "./Components/ProductModal";
import Listing from "./Pages/Listing";
import ProductDetails from "./Pages/ProductDetails";
import Cart from "./Pages/Cart";
import SignIn from "./Pages/SignIn";
import SignUp from "./Pages/SignUp";
import MyList from "./Pages/myList";
import { fetchDataFromApi, postData } from "./utils/api";
import Checkout from "./Pages/Checkout";
import Orders from "./Pages/Orders";
import SearchPage from "./Pages/SearchPage";
const Mycontext = createContext();

function App() {
    const [countryList, setCountryList] = useState([]);
    const [isOpenProductModal, setIsOpenProductModal] = useState({ id: '', open: false });

    const [isHeaderFooterShow, setIsHeaderFooterShow] = useState(true);
    const [isLogin, setIsLogin] = useState(false);
    const [baseUrl, setBaseUrl] = useState("http://localhost:4000/");
    const [productData, setProductData] = useState();
    const [CategoryData, setCategoryData] = useState([]);
    const [subCategoryData, setsubCategoryData] = useState([]);

    const [activeCat, setActiveCat] = useState('');
    const [addingInCart, setAddingInCart] = useState(false);
    const [cartData, setCartData] = useState();
    const [searchData,setSearchData] = useState([]);
    const [user, setUser] = useState({
        name: "",
        email: "",
        userID: ""
    });



    useEffect(() => {
        getCountry('https://countriesnow.space/api/v0.1/countries');
        fetchDataFromApi("/api/category").then((res) => {
            setCategoryData(res.categoryList);
            setActiveCat(res.categoryList[0]?.name);
        });

        fetchDataFromApi("/api/subCat?page=1&perPage=6").then((res) => {
            setsubCategoryData(res.SubCategoryList);
        });
        fetchDataFromApi("/api/cart").then((res) => {
            setCartData(res);
        });
    }, []);

    useEffect(() => {
        if (isOpenProductModal?.id) {
            fetchDataFromApi(`/api/products/${isOpenProductModal.id}`).then((res) => {
                setProductData(res);
            }).catch((error) => {
                console.error("Error fetching product:", error);
            });
        }
    }, [isOpenProductModal]);


    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            setIsLogin(true);
            const userData = JSON.parse(localStorage.getItem("user"));
            setUser(userData);  // Đảm bảo bạn đọc đúng dữ liệu
        } else {
            setIsLogin(false);
        }
    }, []);
    const getCountry = async (url) => {
        try {
            const response = await axios.get(url);
            setCountryList(response.data.data);
        } catch (error) {
            console.error('Error fetching countries:', error.response?.status, error.message);
        }
    };

    const addToCart = (data) => {
        const user = JSON.parse(localStorage.getItem("user"));

        if (!user) {
            alert("Bạn cần đăng nhập để thêm sản phẩm vào giỏ hàng");
            return; // Dừng hàm nếu người dùng chưa đăng nhập
        }

        setAddingInCart(true);

        postData(`/api/cart/add`, data)
            .then((res) => {
                if (res !== null && res.status !== undefined) {
                    if (res.status) {
                        alert(res.message); // Hiển thị thông báo thành công

                        setTimeout(() => {
                            setAddingInCart(false);
                        }, 1000);
                        getCartData(); // Gọi lại API để lấy dữ liệu giỏ hàng
                    } else {
                        alert(res.message); // Hiển thị thông báo nếu sản phẩm đã tồn tại
                        setAddingInCart(false);
                    }
                } else {
                    alert("Đã xảy ra lỗi, vui lòng thử lại sau.");
                    setAddingInCart(false);
                }
            })
            .catch((error) => {
                alert("Lỗi kết nối: " + error.message);
                setAddingInCart(false);
            });
    };


    const getCartData = () => {
        fetchDataFromApi("/api/cart").then((res) => {
            setCartData(res);
        });
    }


    const values = {
        countryList,
        isOpenProductModal,
        setIsOpenProductModal,
        isHeaderFooterShow,
        setIsHeaderFooterShow,
        isLogin,
        setIsLogin,
        baseUrl,
        CategoryData,
        setCategoryData,
        subCategoryData,
        setsubCategoryData,
        activeCat,
        user,
        setUser,
        addToCart,
        addingInCart,
        setAddingInCart,
        cartData,
        setCartData,
        getCartData,
        searchData,
        setSearchData
    };



    return (
        <BrowserRouter>
            <Mycontext.Provider value={values}>
                {isHeaderFooterShow && <Header />}

                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/subCat/:id" element={<Listing />} />
                    <Route path="/product/:id" element={<ProductDetails />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/signIn" element={<SignIn />} />
                    <Route path="/signUp" element={<SignUp />} />
                    <Route path="/myList" element={<MyList />} />
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/orders" element={<Orders />} />
                    <Route path="/search" element={<SearchPage />} />
                </Routes>

                {isHeaderFooterShow && <Footer />}
                {isOpenProductModal.open && <ProductModal data={productData} />}
            </Mycontext.Provider>
        </BrowserRouter>
    );
}

export default App;
export { Mycontext };
