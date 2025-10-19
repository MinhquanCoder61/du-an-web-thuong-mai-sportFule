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
import { postData } from '../../utils/api';
import { useNavigate } from 'react-router-dom';
import { CircularProgress } from "@mui/material";
const Login = () => {
    const [inputIndex, setInputIndex] = useState(null);
    const [isShowPassword, setisShowPassword] = useState(false)
    const context = useContext(MyContext);
    const [isLoading, setIsLoading] = useState(false);
    const [formfields, setFormfields] = useState({
        email: "",
        password: "",
        isAdmin: true
    });
    const onchangeInput = (e) => {
        setFormfields(() => ({
            ...formfields,
            [e.target.name]: e.target.value
        }))
    }
    useEffect(() => {
        context.setisHideSidebarAndHeader(true);
    }, []);
    const focusInput = (index) => {
        setInputIndex(index)
    };
    const history = useNavigate();
    const signIn = async (e) => {
        e.preventDefault();

        try {
            if (formfields.email.trim() === "") {
                alert("Email đang để trống");
                return;
            }

            if (formfields.password.trim() === "") {
                alert("Mật khẩu đang để trống");
                return;
            }
            setIsLoading(true);
            const res = await postData("/api/user/signin", formfields);
            alert("Đăng nhập thành công");
            setIsLoading(false);
            localStorage.setItem("token", res.token);
            localStorage.setItem("user", JSON.stringify({
                name: res.user?.name,
                email: res.user?.email,
                id: res.user?._id,
            }));

            // Cập nhật context sau khi lưu vào localStorage
            context.setUser({
                name: res.user?.name,
                email: res.user?.email
            });

            window.location.href = "/dashboard";
        } catch (error) {
            console.error("Đã xảy ra lỗi khi đăng nhập:", error);
            alert("Đăng nhập thất bại. Vui lòng thử lại.");
        }
    };



    return (
        <>
            <img src={patern} className='logoPatern' />
            <section className="loginSection">
                <div className="loginBox">
                    <div className='logo text-center'>
                        <img src={logo} width="80px" />
                        <h5 className='font-weight-bold'>Đăng nhập admin</h5>
                    </div>
                    <div className='wrapper mt-3 card border '>
                        <form onSubmit={signIn}>
                            <div className={`form-group  position-relative ${inputIndex === 0 && 'focus'}`}>
                                <span className='icon'><MdEmail /></span>
                                <input type='text' className='form-control' placeholder='nhập email của bạn ' onFocus={() => focusInput(0)} onBlur={() => setInputIndex(null)} name="email" onChange={onchangeInput} />
                            </div>
                            <div className={`form-group  position-relative ${inputIndex === 1 && 'focus'}`}>
                                <span className='icon'><RiLockPasswordFill /></span>
                                <input type={`${isShowPassword === true ? 'text' : 'password'}`} className='form-control' placeholder='nhập pass của bạn ' onFocus={() => focusInput(1)} onBlur={() => setInputIndex(null)} name="password" onChange={onchangeInput} />
                                <span className='toggleShowPassword' onClick={() =>
                                    setisShowPassword(!isShowPassword)
                                }>
                                    {
                                        isShowPassword === true ? <FaEyeSlash /> : <FaEye />
                                    }

                                </span>
                            </div>
                            <div className='form-group'>
                                <Button type='submit' className=" btn-red btn-lg w-100 btn-big">
                                    {isLoading === true ? <CircularProgress /> : 'Đăng nhập'}
                                   </Button>
                            </div>
                            <div className='form-group text-center mb-0'>
                                <Link to={'/forgot-password'} className='link text-center'> Quên mật khẩu</Link>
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
                    </div>
                    <div className='wrapper mt-3 card border footer'>
                        <span className='text-center'>
                            Nếu bạn không có tài khoản? <Link to={'/signUp'} className='link color ml-2'>Đăng kí</Link>
                        </span>
                    </div>
                </div>
            </section></>

    )
}
export default Login;