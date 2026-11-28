// import React from 'react'
// import { useSelector , useDispatch } from 'react-redux'
// import { decrement, increment , incrementByValue } from '../features/counterSlice'
// import { useState } from 'react'
// const LoginPage = () => {

//   const [inpValue , setInpValue] = useState(0);

//   let dispatch = useDispatch();

//   let { count } = useSelector((store) => store.counter )

//   return (
//     <div>
//     <h1>count is {count}</h1>
//    <div className="flex gap-4">
//      <button onClick={() => dispatch(decrement())}>Decrement</button>
//     <button onClick={() => dispatch(increment())}>Increment</button>
//    </div>
//    <br />
//    <br />
//     <input type="text" placeholder='Enter count' onChange={(e) => setInpValue(e.target.value) } />
//     <button  onClick={() => dispatch(incrementByValue(inpValue))}>Add to count </button>
//     </div>
//   )
// }

// export default LoginPage

import React from "react";
import { useAuth } from "../hooks/authHook";


function Login() {
 let { navigate, register, handleSubmit, errors , loginForm } = useAuth();
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-100 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-2">

        {/* Left Section */}
        <div className="hidden md:flex flex-col items-center justify-center text-center p-10 bg-gradient-to-br from-indigo-100 to-purple-200">
          <div className="text-7xl mb-8">🔐</div>

          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome Back!
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed max-w-sm">
            Sign in to continue your journey.
            We're happy to have you back!
          </p>

          <div className="mt-12 text-7xl">💻</div>

          <p className="mt-6 text-gray-600 font-medium">
            Your next big idea starts here.
          </p>
        </div>

        {/* Right Section */}
        <div className="p-7 sm:p-10 md:p-12">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900">
              Login
            </h1>

            <p className="text-gray-500 mt-3">
              Enter your details to access your account.
            </p>
          </div>

          <form onSubmit={handleSubmit (loginForm)} className="space-y-5">

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>

              <input
               {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                    message: "Please enter a valid email address",
                  },
                })}
                type="email"
                placeholder="you@example.com"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
              />
              <p className="text-red-500 text-sm mt-1">
                {errors.email?.message}
              </p>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>

              <input
               {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters long",
                  },
                })}
                type="password"
                placeholder="Enter your password"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
              />
              <p className="text-red-500 text-sm mt-1">
                {errors.password?.message}
              </p>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between gap-3 text-sm">
              <label className="flex items-center gap-2 text-gray-600">
                <input
                  type="checkbox"
                  className="h-4 w-4 accent-indigo-600"
                />
                Remember me
              </label>

              <span className="text-indigo-600 font-semibold cursor-pointer hover:text-indigo-800">
                Forgot password?
              </span>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition duration-200"
            >
              Login →
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-7">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-sm text-gray-400">OR</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Social Login Buttons */}
          <div className="space-y-3">
            <button
              type="button"
              className="w-full border border-gray-300 py-3 rounded-xl font-medium text-gray-700 hover:bg-gray-50 transition"
            >
              🌐 Continue with Google
            </button>

            <button
              type="button"
              className="w-full border border-gray-300 py-3 rounded-xl font-medium text-gray-700 hover:bg-gray-50 transition"
            >
              💻 Continue with GitHub
            </button>
          </div>

          {/* Register Link */}
          <p className="text-center text-sm text-gray-500 mt-8">
            Don't have an account?{" "}
            <span 
            onClick = {() => navigate("/register")}
            className="text-indigo-600 font-semibold cursor-pointer hover:text-indigo-800">
              Sign up
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;

