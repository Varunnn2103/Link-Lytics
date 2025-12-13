import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import TextField from './TextField';
import { Link, useNavigate } from 'react-router-dom';
import { FiUserPlus } from 'react-icons/fi'; // Icon for the header

import api from '../api/api'; // Uncomment if using API logic
import toast from 'react-hot-toast'; // Uncomment if using toast notifications

const RegisterPage = () => {
    const navigate = useNavigate();
    const [loader, setLoader] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm({
        defaultValues: {
            username: "",
            email: "",
            password: "",
        },
        mode: "onTouched",
    });

    // Mock registerHandler since API is commented out
    const registerHandler = async (data) => {
        setLoader(true);
        console.log("Registering with:", data);
        
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 1500)); 
        
        try {
            // Replace with actual API call:
            const { data: response } = await api.post("/api/auth/public/register", data);
            
            console.log("Registration Successful (Mock)");
            toast.success("Registration Successful!"); // Uncomment if using toast
            
            reset();
            navigate("/login"); 
        } catch (error) {
            console.error("Registration Failed (Mock)", error);
            toast.error("Registration Failed!"); // Uncomment if using toast
        } finally {
            setLoader(false);
        }
    };

    return (
        // Use a light gray background for contrast
        <div className='min-h-[calc(100vh-64px)] flex justify-center items-center bg-gray-50 dark:bg-gray-900'>
            <form 
                onSubmit={handleSubmit(registerHandler)}
                // Modern, clean card style with border and shadow
                className="sm:w-[450px] w-[360px] bg-white py-10 sm:px-10 px-6 rounded-xl shadow-2xl border border-gray-100"
            >
                <div className="text-center">
                    <FiUserPlus className="mx-auto text-5xl text-blue-600 mb-3" />
                    <h1 
                        // Apply the gradient style to the main title
                        className="font-extrabold text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-cyan-500 lg:text-3xl text-2xl mb-1"
                    >
                        Create Your Account
                    </h1>
                    <p className="text-gray-500 text-sm">Start optimizing your links today.</p>
                </div>
                

                {/* Separator - Use a thinner, lighter line */}
                <hr className='mt-6 mb-7 border-gray-200'/> 

                <div className="flex flex-col gap-5">
                    <TextField
                        label="Username"
                        required
                        id="username"
                        type="text"
                        message="*Username is required"
                        placeholder="Choose a username"
                        register={register}
                        errors={errors}
                    />

                    <TextField
                        label="Email"
                        required
                        id="email"
                        type="email"
                        message="*Email is required"
                        placeholder="Type your email"
                        register={register}
                        errors={errors}
                    />

                    <TextField
                        label="Password"
                        required
                        id="password"
                        type="password"
                        message="*Password is required (min 8 characters)"
                        placeholder="Create a password"
                        register={register}
                        min={8}
                        errors={errors}
                    />
                </div>

                <button
                    disabled={loader}
                    type='submit'
                    className='bg-linear-to-r from-blue-600 to-cyan-500 w-full py-3 text-white font-bold rounded-lg my-6 shadow-md hover:shadow-xl transition-all duration-300 disabled:opacity-50'
                >
                    {loader ? (
                        <span className="flex items-center justify-center">
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Processing...
                        </span>
                    ) : "Register"}
                </button>

                <p className='text-center text-sm text-gray-600'>
                    Already have an account? 
                    <Link
                        className='font-semibold underline ml-1 hover:text-blue-600 transition-colors duration-200'
                        to="/login">
                        <span className='text-blue-500'> Log In</span>
                    </Link>
                </p>
            </form>
        </div>
    )
}

export default RegisterPage