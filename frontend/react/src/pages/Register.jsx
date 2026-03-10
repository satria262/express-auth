import Input from "../components/ui/Input";
import google from '../assets/icons8-google-48.png'
import axios from 'axios'
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {api} from "../services/api";

export default function Register() {
    const navigate = useNavigate();
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [error, setError] = useState('')
    const register = async () => {
        const data = {
            name,
            email,
            password,
        }

        if (password !== confirmPassword) {
            setError("Password isn't match")
            return
        }

        api.post('/register', data).then((result) => {
            const data = result.data
            localStorage.setItem("token", data.token)
            navigate('/products')
        }).catch((err) => {
            console.log(err)
        });
    }

    return (
        <div className="px-4 my-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-10 bg-[#F4F7FF] p-2 rounded-full">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
            </svg>
            <h1 className="text-center text-2xl font-semibold mb-16">Signup</h1>
            <div className="bg-[#F4F7FF] flex justify-center space-x-2 items-center py-2 rounded-md">
                <img src={google} alt="" className="size-8" />
                <p className="font-medium">Sign up with Google</p>
            </div>
            <div className="my-8">
                <div className="w-full h-[1px] bg-gray-400 rounded-full"></div>
                <p className="z-10 -mt-4 bg-white w-fit mx-auto px-4">or sign up with</p>
            </div>
            <Input label="Full Name"  placeholder="Becca Ade" onChange={(e) => setName(e.target.value)} />
            <Input label="Email Address"  placeholder={ name ? name.replace(/\s/g, "") + "@gmail.com" : "Name@example.com"} onChange={(e) => setEmail(e.target.value)} />
            <Input label="Password" placeholder="********" isPassword={true} onChange={(e) => setPassword(e.target.value)} />
            <Input label="Confirm Password" placeholder="********" isPassword={true} onChange={(e) => setConfirmPassword(e.target.value)} />
            {error && <p className="text-red-500 text-center w-full my-4 bg-red-200 rounded-md py-2">{error}</p>}
            <button className="bg-[#1443C3] text-white w-full rounded-full py-2 font-medium mt-2" onClick={() => register()}>Signup</button>
            <p className="text-center mt-4">Have an Account?
                <Link to="/login" className="text-[#1443C3]"> Sign in here</Link>
            </p>
        </div>
    )
}