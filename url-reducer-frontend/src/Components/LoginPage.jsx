import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import TextField from './TextField';
import { Link, useNavigate } from 'react-router-dom';
import { FiLogIn } from 'react-icons/fi'; // Icon for the header
import api from '../api/api'; // Assuming you uncommented these for the actual app
import toast from 'react-hot-toast';
import { useStoreContext } from '../contextApi/ContextApi'; // Assuming this is linked to the ThemeContext setup

const LoginPage = () => {
    const navigate = useNavigate();
    const [loader, setLoader] = useState(false);
    const { setToken } = useStoreContext(); // Uncomment if using context

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm({
        defaultValues: {
            username: "",
            password: "",
        },
        mode: "onTouched",
    });

    const loginHandler = async (data) => {
        setLoader(true);
        console.log("Logging in with:", data);
        
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 1500)); 
        
        try {
            // Uncomment and replace with actual API call:
            const { data: response } = await api.post(
                "/api/auth/public/login",
                data
            );
            console.log(response.token);
            setToken(response.token);
            localStorage.setItem("JWT_TOKEN", JSON.stringify(response.token));
            toast.success("Login Successful!")
            
            console.log("Login Successful (Mock)");
            toast.success("Login Successful!"); // Uncomment if using toast
            
            reset();
            navigate("/dashboard");
        } catch (error) {
            console.error("Login Failed (Mock)", error);
            toast.error("Login Failed!"); // Uncomment if using toast
        } finally {
            setLoader(false);
        }
    };

    return (
        // Body Background: bg-gray-50 (light) -> dark:bg-gray-900 (dark)
        <div className='min-h-[calc(100vh-64px)] flex justify-center items-center bg-gray-50 dark:bg-gray-900'> 
            <form 
                onSubmit={handleSubmit(loginHandler)}
                // Form Card: bg-white (light) -> dark:bg-gray-800 (dark)
                className="sm:w-[450px] w-[360px] bg-white dark:bg-white py-10 sm:px-10 px-6 rounded-xl shadow-2xl border border-gray-100 dark:border-gray-700"
            >
                <div className="text-center">
                    <FiLogIn className="mx-auto text-5xl text-blue-600 mb-3" />
                    <h1 
                        // Title: Apply the consistent gradient style
                        className="font-extrabold text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-cyan-500 lg:text-3xl text-2xl mb-1"
                    >
                        Welcome Back
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">Sign in to manage your link analytics.</p>
                </div>

                {/* Separator line color */}
                <hr className='mt-6 mb-7 border-gray-200 dark:border-gray-700'/> 

                <div className="flex flex-col gap-5">
                    {/* Note: The TextField component itself needs internal dark mode support */}
                    <TextField
                        label="Username"
                        required
                        id="username"
                        type="text"
                        message="*Username is required"
                        placeholder="Type your username"
                        register={register}
                        errors={errors}
                    />

                    <TextField
                        label="Password"
                        required
                        id="password"
                        type="password"
                        message="*Password is required (min 6 characters)"
                        placeholder="Type your password"
                        register={register}
                        min={6}
                        errors={errors}
                    />
                </div>

                <button
                    disabled={loader}
                    type='submit'
                    // Button: Apply the consistent gradient style
                    className='bg-linear-to-r from-blue-600 to-cyan-500 w-full py-3 text-white font-bold rounded-lg my-6 shadow-md hover:shadow-xl transition-all duration-300 disabled:opacity-50'
                >
                    {loader ? (
                        <span className="flex items-center justify-center">
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Authenticating...
                        </span>
                    ) : "Login"}
                </button>

                {/* Footer Link */}
                <p className='text-center text-sm text-gray-600 dark:text-gray-400'>
                    Don't have an account? 
                    <Link
                        className='font-semibold underline ml-1 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors duration-200'
                        to="/register">
                        <span className='text-blue-500'> Sign Up</span>
                    </Link>
                </p>
            </form>
        </div>
    );
}

export default LoginPage;