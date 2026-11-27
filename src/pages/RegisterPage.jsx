import React from "react";
import { useAuth } from "../hooks/authHook";
export default function Register() {
  let { navigate, register, handleSubmit, errors , registerForm } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-100 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-2">
        {/* Left Section */}
        <div className="hidden md:flex flex-col items-center justify-center text-center p-10 bg-gradient-to-br from-indigo-100 to-purple-200">
          <div className="text-7xl mb-8">🚀</div>

          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Join Us Today!
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed max-w-sm">
            Create your account and start your journey towards something
            amazing.
          </p>

          <div className="mt-12 text-7xl">✨</div>

          <p className="mt-6 text-gray-600 font-medium">
            Your journey begins here.
          </p>
        </div>

        {/* Right Section */}
        <div className="p-7 sm:p-10 md:p-12">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900">Create Account</h1>

            <p className="text-gray-500 mt-3">
              Please enter your details to sign up.
            </p>
          </div>

          <form onSubmit={handleSubmit(registerForm)} className="space-y-5">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name
              </label>

              <input
                {...register("name", {
                  required: "Name is required",
                })}
                type="text"
                placeholder="Enter your full name"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
              />
              <p className="text-red-500 text-sm mt-1">
                {errors.name?.message}
              </p>
            </div>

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
                placeholder="Create a password"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
              />
              <p className="text-red-500 text-sm mt-1">
                {errors.password?.message}
              </p>
            </div>

            {/* Terms */}
            <div className="flex items-center gap-3">
              <input type="checkbox" className="h-4 w-4 accent-indigo-600" />

              <p className="text-sm text-gray-600">
                I agree to the{" "}
                <span className="text-indigo-600 font-semibold cursor-pointer">
                  Terms & Conditions
                </span>
              </p>
            </div>

            {/* Register Button */}
            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition duration-200"
            >
              Create Account →
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-7">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-sm text-gray-400">OR</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Social Buttons */}
          <div className="space-y-3">
            <button
              type="button"
              className="w-full border border-gray-300 py-3 rounded-xl font-medium text-gray-700 hover:bg-gray-50 transition"
            >
              🌐 Sign up with Google
            </button>

            <button
              type="button"
              className="w-full border border-gray-300 py-3 rounded-xl font-medium text-gray-700 hover:bg-gray-50 transition"
            >
              💻 Sign up with GitHub
            </button>
          </div>

          {/* Login Link */}
          <p className="text-center text-sm text-gray-500 mt-8">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/")}
              className="text-indigo-600 font-semibold cursor-pointer hover:text-indigo-800"
            >
              Login
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
