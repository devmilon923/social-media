"use client";
import { useState } from "react";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import Image from "next/image";
import loginImage from "./assets/images/login.png";
import logo from "./assets/images/logo.svg";
import Link from "next/link";
import google from "./assets/images/google.svg";
import { useRouter } from "next/navigation";
import useAxiosPublic from "./hooks/useAxiosPublic";
import { setToken, setUser } from "./redux/userSlice";
import { useDispatch } from "react-redux";
import { useLoginMutation } from "./redux/api/call/authApi";
import { baseApi } from "./redux/api/baseApi";

export default function LoginScreen() {
  const router = useRouter();
  const dispatch = useDispatch();
  const [login, { isLoading }] = useLoginMutation();
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    try {
      const result: any = await login(formData);
      const user = result.data.data.user;
      const token = result.data.data.token || null;
      const message = result.data.message;
      if (user) {
        console.log(message);
        const data = { ...user, isVerified: result.data.data?.isVerified };
        dispatch(setUser({ ...data }));
        dispatch(setToken(token));
        dispatch(
          baseApi.util.invalidateTags([
            "posts",
            "friend",
            "people",
            "auth",
            "reaction",
            "post",
          ])
        );
        localStorage.setItem("auth", token);
        return router.push("/dashboard");
      }
    } catch (error) {}
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 via-white to-gray-50 flex items-center justify-center p-4">
      {/* Background Blob Decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 -z-10"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-30 -z-10"></div>

      <div className="w-full max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Side - Illustration */}
          <div className="hidden lg:flex justify-center">
            <div className="relative w-full max-w-md">
              {/* Illustration SVG */}
              <Image src={loginImage} alt="" />
            </div>
          </div>

          {/* Right Side - Login Form */}
          <div className="w-full max-w-md">
            {/* Logo */}
            <div className="mb-8">
              <Image src={logo} alt="logo" />
            </div>

            {/* Header Text */}
            <div className="mb-8">
              <p className="text-gray-600 text-sm mb-2">Welcome back</p>
              <h1 className="text-3xl font-bold text-gray-900">
                Login to your account
              </h1>
            </div>

            {/* Google Sign In Button */}
            <button className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition mb-6 cursor-pointer">
              <Image src={google} alt="google-login" />
              <span className="text-gray-700 font-medium">
                Or sign-in with google
              </span>
            </button>

            {/* Divider */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex-1 h-px bg-gray-300"></div>
              <span className="text-gray-500 text-sm">Or</span>
              <div className="flex-1 h-px bg-gray-300"></div>
            </div>

            {/* Login Form */}
            <div className="space-y-4">
              {/* Email Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <div className="relative">
                  <Mail
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email"
                    suppressHydrationWarning
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    suppressHydrationWarning
                    placeholder="Enter your password"
                    className="w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                  />
                  <span className="text-sm text-gray-700">Remember me</span>
                </label>
                <a
                  href="#"
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  Forgot password?
                </a>
              </div>

              {/* Login Button */}
              <button
                onClick={handleSubmit}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition mt-6 cursor-pointer"
              >
                Login now
              </button>
            </div>

            {/* Sign Up Link */}
            <p className="text-center text-gray-700 text-sm mt-6">
              Don't have an account?{" "}
              <Link
                href="/register"
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Create New Account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
