import React, { useState } from 'react';
import axios from 'axios';
import Layout from '../../components/Layout/Layout';
import toast from 'react-hot-toast';
import { useNavigate } from "react-router-dom";
import "./../../styles/AuthStyles.css"

const ChangePassword = () => {
    const [email, setEmail] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [question, setQuestion] = useState("");
    const navigate = useNavigate();

    //form function
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("/api/v1/auth/forgot-password", { email, newPassword, question })
            if (res.data.success) {
                toast.success(res.data && res.data.message);
                navigate("/login");
            } else {
                toast.error(res.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error('User not found, please register first');
        }
    }
    return (
        <Layout title="Forgot Password-Ecommerce app">
            <div className="register">
                <div className="form bg-dark">
                    <h1>FORGOT PASSWORD</h1>
                    <form onSubmit={handleSubmit}>

                        <div className="mb-3">
                            <label htmlFor="exampleInputName" className="form-label">Email</label>
                            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="form-control" required />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="exampleInputName" className="form-label">Which Is Your Favourite Car</label>
                            <input type="text" value={question} onChange={(e) => setQuestion(e.target.value)} className="form-control" required />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
                            <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="form-control" id="exampleInputPassword1" required />
                        </div>
                        <button type="submit" className="btn btn-success" >RESET</button>
                    </form>
                </div>
            </div>
        </Layout>
    )
}

export default ChangePassword