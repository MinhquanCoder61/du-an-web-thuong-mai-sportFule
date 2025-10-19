import { useContext, useEffect, useState } from "react";
import { Mycontext } from "../../App";
// import logoWeb from "../../asset/images/logo1.png";
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { Link } from "react-router-dom";
import { FaGoogle } from "react-icons/fa";
import { FaSquareFacebook } from "react-icons/fa6";
import { CircularProgress } from "@mui/material";
import { useNavigate } from 'react-router-dom';
import { postData } from "../../utils/api";
const SignIn = () => {
    const context = useContext(Mycontext);
    const [isLoading, setIsLoading] = useState(false);
    const [formfields, setFormfields] = useState({
        email: "",
        password: "",
        isAdmin: true
    });
    useEffect(() => {
        context.setIsHeaderFooterShow(false);
    }, []);
    const onchangeInput = (e) => {
        setFormfields(() => ({
            ...formfields,
            [e.target.name]: e.target.value
        }))
    }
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

            window.location.href = "/";
        } catch (error) {
            console.error("Đã xảy ra lỗi khi đăng nhập:", error);
            alert("Đăng nhập thất bại. Vui lòng thử lại.");
            setIsLoading(false)
        }
    };

    return (
        <>
            <section className="section signInPage">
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

                        <form onSubmit={signIn} className="mt-3">
                            <h2>Đăng nhập</h2>
                            <div className="form-group">
                                <TextField id="email" label="Email" type="email" name="email" onChange={onchangeInput} required variant="standard" className="w-100" />
                            </div>
                            <div className="form-group">
                                <TextField id="password" label="Password" name="password" onChange={onchangeInput} type="password" required variant="standard" className="w-100" />
                            </div>

                            <a className="border-effect cursor">
                                Quên mật khẩu?
                            </a>
                            <div className="d-flex align-items-center mt-3 mb-3 ">
                                <Button type="submit" className="btn-blue col btn-lg btn-big ">
                                    {isLoading === true ? <CircularProgress /> : 'Đăng nhập'}
                                </Button>
                                <Link to="/"> <Button className="btn-lg col btn-big ml-3" variant="outlined" onClick={() => context.setIsHeaderFooterShow(true)}>Thoát</Button></Link>
                            </div>
                            <p className="txt">Nếu chưa đăng kí? <Link to="/signUp" className="border-effect">Đăng kí</Link></p>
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

export default SignIn;
