import React, { useState } from 'react';
import axios from 'axios';
import Layout from '../../components/Layout/Layout';
import toast from 'react-hot-toast';
import { Link, useNavigate } from "react-router-dom";
import "./../../styles/AuthStyles.css"
import { useAuth } from '../../context/Auth';

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const [auth, setAuth] = useAuth();

    //form function
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("/api/v1/auth/login", { email, password })
            if (res.data.success) {
                toast.success(res.data && res.data.message);
                setAuth({
                    ...auth,
                    user: res.data.user,
                    token: res.data.token
                })
                localStorage.setItem("auth", JSON.stringify(res.data))
                navigate("/");
            } else {
                toast.error(res.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error('User not found, please register first');
        }
    }

    return (
        <Layout title={"Login-Ecommerce App"}>
            <div className="register">
                <div className="form bg-dark">
                    <h1>LOGIN PAGE</h1>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label htmlFor="exampleInputName" className="form-label">Email</label>
                            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="form-control" required />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
                            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="form-control" id="exampleInputPassword1" required />
                        </div>
                        <button type="submit" className="btn btn-success">LOGIN</button>
                        <Link to="/forgot-password">
                            Forgot Password?
                        </Link>
                    </form>
                </div>
            </div>
        </Layout>
    )
}

export default Login