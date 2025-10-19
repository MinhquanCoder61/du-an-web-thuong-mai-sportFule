import { useContext, useEffect, useState } from "react";
import { Mycontext } from "../../App";
// import logoWeb from "../../asset/images/logo1.png";
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { Link } from "react-router-dom";
import { FaGoogle } from "react-icons/fa";
import { FaSquareFacebook } from "react-icons/fa6";
import { postData } from "../../utils/api";
import { useNavigate } from 'react-router-dom';
import { CircularProgress } from "@mui/material";
const SignUp = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [formfields, setFormfields] = useState({
        name: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
        isAdmin: false
    });
    const history = useNavigate();
    const context = useContext(Mycontext);
    const onchangeInput = (e) => {
        setFormfields(() => ({
            ...formfields,
            [e.target.name]: e.target.value
        }))
    };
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

            // Gửi yêu cầu đăng ký
            setIsLoading(true);
            const res = await postData("/api/user/signup", formfields);
            alert("Đăng ký thành công");
            setIsLoading(false);

            // Chuyển hướng sau khi đăng ký thành công
            setTimeout(() => {
                history("/signIn");
            }, 1000);
        } catch (error) {
            console.error("Đã xảy ra lỗi khi đăng ký:", error);
            alert("Đăng ký thất bại");

            // Dừng loading khi có lỗi
            setIsLoading(false);
        }
    };

    useEffect(() => {
        context.setIsHeaderFooterShow(false);
    }, []);

    return (
        <>
            <section className="section signInPage signUpPage">
                <div className="shape-bottom">
                    <svg fill="#fff" id="Layer_1" x="0px" y="0px" viewBox="0 0 1921 819.8">
                        <path className="st0" d="M1921,413.1v406.7H0V0.5h0.4l228.1,598.3c30,74.4,80.8,130.6,152.5,168.6c107.6,57,212.1,40.7,245.7,34.4 c22.4-4.2,54.9-13.1,97.5-26.6L1921,400.5V413.1z"></path>
                    </svg>
                </div>
                <div className="container">
                    <div className="box card p-3 shadow border-0">
                        <div className="text-center">
                            {/* <img src={logoWeb} alt="Logo" /> */}
                        </div>

                        <form onSubmit={signUp} className="mt-3">
                            <h2>Đăng kí</h2>
                            <div className="row">
                                <div className="col-md-6">
                                    <div className="form-group">
                                        <TextField label="Name" name="name" onChange={onchangeInput} type="text" required variant="standard" className="w-100" />
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="form-group">
                                        <TextField label="Số điện thoại" name="phone" onChange={onchangeInput} type="text" required variant="standard" className="w-100" />
                                    </div>
                                </div>
                            </div>
                            <div className="form-group">
                                <TextField id="email" label="Email" name="email" onChange={onchangeInput} type="text" required variant="standard" className="w-100" />
                            </div>
                            <div className="form-group">
                                <TextField id="password" label="Password" name="password" onChange={onchangeInput} type="password" required variant="standard" className="w-100" />
                            </div>

                            <a className="border-effect cursor">
                                Quên mật khẩu?
                            </a>
                            <div className="d-flex align-items-center mt-3 mb-3 ">
                                <div className="row w-100">
                                    <div className="col-md-6">
                                        <Button type="submit" className="btn-blue w-100 btn-lg btn-big ">   {
                                            isLoading === true ? <CircularProgress /> : 'Đăng kí'
                                        }</Button>
                                    </div>
                                    <div className="col-md-6 pr-0">
                                        <Link to="/" className="d-block w-100"> <Button className="btn-lg w-100 btn-big " variant="outlined" onClick={() => context.setIsHeaderFooterShow(true)}>Thoát</Button></Link>

                                    </div>
                                </div>

                            </div>
                            <p className="txt">Nếu chưa đăng kí? <Link to="/signIn" className="border-effect">Đăng nhập</Link></p>
                            <h6 className="mt-4 text-center font-weight-bold">
                                Hoặc tiếp tục bằng tài khoảng mạng xã hội
                            </h6>
                            <ul className="list list-inline  mt-3 mb-1 socials text-center">
                                <li className="list-inline-item">
                                    <Link to="#">
                                        <FaSquareFacebook />
                                    </Link>
                                </li>
                                <li className="list-inline-item">
                                    <Link to="#">
                                        <FaGoogle />
                                    </Link>
                                </li>

                            </ul>
                        </form>
                    </div>
                </div>
            </section>
        </>
    );
};

export default SignUp;
