import React, { useState } from 'react';
import axios from 'axios';
import Layout from '../../components/Layout/Layout';
import toast from 'react-hot-toast';
import { useNavigate } from "react-router-dom";
import "./../../styles/AuthStyles.css"

const Register = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [question, setQuestion] = useState("");
    const navigate = useNavigate();

    //form function
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("/api/v1/auth/register", { name, email, password, phone, address, question })
            if (res.data.success) {
                toast.success(res.data && res.data.message);
                navigate("/login");
            } else {
                toast.error(res.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error('Something went wrong');
        }
    }
    return (
        <Layout title={"Register-Ecommerce App"}>
            <div className="register">
                <div className="form bg-dark">
                    <h1>REGISTER PAGE</h1>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label htmlFor="exampleInputName" className="form-label">Name</label>
                            <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="form-control" required />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="exampleInputName" className="form-label">Email</label>
                            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="form-control" id="exampleInputEmail" required />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
                            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="form-control" id="exampleInputPassword1" required />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="exampleInputName" className="form-label">Phone</label>
                            <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} className="form-control" required />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="exampleInputName" className="form-label">Address</label>
                            <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} className="form-control" required />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="exampleInputName" className="form-label">Which Is Your Favourite Car</label>
                            <input type="text" value={question} onChange={(e) => setQuestion(e.target.value)} className="form-control" required />
                        </div>
                        <button type="submit" className="btn btn-success">REGISTER</button>
                    </form>
                </div>
            </div>
        </Layout>
    )
}

export default Register