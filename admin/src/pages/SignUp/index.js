import { useContext, useEffect, useState } from 'react';
import logo from '../../assets/images/logo1.png'
import patern from '../../assets/images/backgroundAdmin.jpg'
import { MyContext } from '../../App';
import { MdEmail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';
import { GoShieldLock } from "react-icons/go";
import { FaUserCircle } from "react-icons/fa";
import { IoPhonePortraitOutline } from "react-icons/io5";
import { postData } from '../../utils/api';
import {useNavigate} from 'react-router-dom';
import {  CircularProgress } from "@mui/material";
const SignUp = () => {
    const [inputIndex, setInputIndex] = useState(null);
    const [isShowPassword, setisShowPassword] = useState(false)
    const [isShowComfirmPassword, setisShowComfirmPassword] = useState(false);
    const[isLoading,setIsLoading] = useState(false);
    const [formfields, setFormfields] = useState({
        name: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
        isAdmin: true
    });
    const history = useNavigate();
    const context = useContext(MyContext);
    useEffect(() => {
        context.setisHideSidebarAndHeader(true);
    }, []);
    const focusInput = (index) => {
        setInputIndex(index)
    };
    const onchangeInput = (e) => {
        setFormfields(() => ({
            ...formfields,
            [e.target.name]: e.target.value
        }))
    }
    const signUp = async (e) => {
        e.preventDefault();
        
        try {
            // Kiểm tra các trường đầu vào
            if (formfields.name.trim() === "") {
                alert("Tên đang để trống");
                return; // Dừng lại nếu tên trống
            }
            if (formfields.email.trim() === "") {
                alert("Email đang để trống");
                return; // Dừng lại nếu email trống
            }
            if (formfields.phone.trim() === "") {
                alert("Số điện thoại đang để trống");
                return; // Dừng lại nếu số điện thoại trống
            }
            if (formfields.password.trim() === "") {
                alert("Mật khẩu đang để trống");
                return; // Dừng lại nếu mật khẩu trống
            }
            if (formfields.confirmPassword.trim() === "") {
                alert("Nhập lại mật khẩu đang để trống");
                return; // Dừng lại nếu nhập lại mật khẩu trống
            }
            if (formfields.confirmPassword !== formfields.password) {
                alert("Mật khẩu không trùng khớp");
                return; // Dừng lại nếu mật khẩu không khớp
            }
    
            // Gửi yêu cầu đăng ký
            setIsLoading(true);
            const res = await postData("/api/user/signup", formfields);
            alert("Đăng ký thành công");
            setIsLoading(false);
            // Chuyển hướng sau khi đăng ký thành công
            setTimeout(() => {
                history("/login");
            }, 2000);
        } catch (error) {
            console.error("Đã xảy ra lỗi khi đăng ký:", error);
            alert("Đăng ký thất bại:");
        }
    };
    
    return (
        <>
            <img src={patern} className='logoPatern' />
            <section className="loginSection signUpSection">

                <div className='row'>
                    <div className='col-md-8 d-flex align-items-center flex-column part1 justify-content-center'>
                        <h1>BẢNG ĐIỀU KHIỂN (DASHBOARD) VÀ BẢNG QUẢN TRỊ (ADMIN PANEL) THƯƠNG MẠI ĐIỆN TỬ THỂ THAO VỚI THIẾT KẾ UX/UI TỐT NHẤT. </h1>
                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>

                        <div className='w-100 mt-4'>
                            <Button className='btn-red btn-lg btn-big'>Go to home</Button>
                        </div>

                    </div>
                    <div className='col-md-4 pr-0'>
                        <div className="loginBox">
                            <div className='logo text-center'>
                                <img src={logo} width="80px" />
                                <h5 className='font-weight-bold'>Đăng kí  admin</h5>
                            </div>
                            <div className='wrapper mt-3 card border '>
                                <form onSubmit={signUp}>
                                    <div className={`form-group  position-relative ${inputIndex === 0 && 'focus'}`}>
                                        <span className='icon'><FaUserCircle /></span>
                                        <input type='text' className='form-control' placeholder='nhập tên của bạn ' onFocus={() => focusInput(0)} onBlur={() => setInputIndex(null)} autoFocus name="name" onChange={onchangeInput} />
                                    </div>
                                    <div className={`form-group  position-relative ${inputIndex === 1 && 'focus'}`}>
                                        <span className='icon'><MdEmail /></span>
                                        <input type='text' className='form-control' placeholder='nhập email của bạn ' onFocus={() => focusInput(1)} onBlur={() => setInputIndex(null)} name="email" onChange={onchangeInput} />
                                    </div>
                                    <div className={`form-group  position-relative ${inputIndex === 2 && 'focus'}`}>
                                        <span className='icon'><IoPhonePortraitOutline /></span>
                                        <input type='text' className='form-control' placeholder='nhập số điện thoại của bạn ' onFocus={() => focusInput(2)} onBlur={() => setInputIndex(null)} name="phone" onChange={onchangeInput} />
                                    </div>
                                    <div className={`form-group  position-relative ${inputIndex === 3 && 'focus'}`}>
                                        <span className='icon'><RiLockPasswordFill /></span>
                                        <input type={`${isShowPassword === true ? 'text' : 'password'}`} className='form-control' placeholder='nhập pass của bạn ' onFocus={() => focusInput(3)} onBlur={() => setInputIndex(null)} name="password" onChange={onchangeInput} />
                                        <span className='toggleShowPassword' onClick={() =>
                                            setisShowPassword(!isShowPassword)
                                        }>
                                            {
                                                isShowPassword === true ? <FaEyeSlash /> : <FaEye />
                                            }

                                        </span>
                                    </div>
                                    <div className={`form-group  position-relative ${inputIndex === 5 && 'focus'}`}>
                                        <span className='icon'><GoShieldLock /></span>
                                        <input type={`${isShowComfirmPassword === true ? 'text' : 'password'}`} className='form-control' placeholder='nhập lại pass của bạn ' onFocus={() => focusInput(5)} onBlur={() => setInputIndex(null)} name='confirmPassword' onChange={onchangeInput} />
                                        <span className='toggleShowPassword' onClick={() =>
                                            setisShowComfirmPassword(!isShowComfirmPassword)
                                        }>
                                            {
                                                isShowComfirmPassword === true ? <FaEyeSlash /> : <FaEye />
                                            }

                                        </span>
                                    </div>
                                    <div className='form-group' >
                                        <Button type='submit' className=" btn-red btn-lg w-100 btn-big">
                                            {
                                                isLoading===true?<CircularProgress/>:'Đăng kí'
                                            }
                                            </Button>
                                    </div>
                                    <div className='form-group text-center mb-0'>

                                        <div className='d-flex align-items-center justify-content-center or mt-3 mb-3'>
                                            <span className='line'></span>
                                            <span className='txt'>or</span>
                                            <span className='line'></span>
                                        </div>
                                        <Button variant='outlined' className='w-100 btn-lg loginWithGoogle'>
                                            Đăng nhập với Google
                                        </Button>
                                    </div>

                                </form>
                                <span className='text-center d-block mt-3'>
                                    Đã có tài khoản? <Link to={'/login'} className='link color ml-2'>Đăng nhập</Link>
                                </span>
                            </div>

                        </div>
                    </div>
                </div>


            </section></>


    )
}
export default SignUp;