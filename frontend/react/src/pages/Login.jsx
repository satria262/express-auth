import Input from "../components/ui/Input";
import google from '../assets/icons8-google-48.png'
import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useState } from "react";
import axios from "axios";
import {api} from "../services/api";

export default function Login() {
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')

    const login = async () => {
        const input = {
            email,
            password,
        }
        const res = await api.post('/login', input)
        const data = res.data
        if (data.message) {
            setError(data.message)
        }
        if (data.status) {
            localStorage.setItem('token', data.token)
            navigate('/products')
        }
    }
    return (
        <div className="px-4 my-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-10 bg-[#F4F7FF] p-2 rounded-full">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
            </svg>
            <h1 className="text-center text-2xl font-semibold mb-16">Login</h1>
            <div className="bg-[#F4F7FF] flex justify-center space-x-2 items-center py-2 rounded-md">
                <img src={google} alt="" className="size-8" />
                <p className="font-medium">Sign in with Google</p>
            </div>
            <div className="my-8">
                <div className="w-full h-[1px] bg-gray-400 rounded-full"></div>
                <p className="z-10 -mt-4 bg-white w-fit mx-auto px-4">or sign in with</p>
            </div>
            <Input label="Email Address"  placeholder="Name@example.com" onChange={(e) => setEmail(e.target.value)} />
            <Input label="Password" placeholder="********" isPassword={true} onChange={(e) => setPassword(e.target.value)} />
            {error && <p className="text-red-500 text-center w-full my-4 bg-red-200 rounded-md py-2">{error}</p>}
            <button className="bg-[#1443C3] text-white w-full rounded-full py-2 font-medium mt-2" onClick={() => login()}>Login</button>
            <p className="text-center mt-4">Don't have an Account?
                <Link to="/register" className="text-[#1443C3]"> Sign Up here</Link>
            </p>
        </div>
    )
}