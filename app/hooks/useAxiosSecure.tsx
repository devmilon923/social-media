"use client";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "../contextAPi/AuthContext";

const axiosSecure = axios.create({
  baseURL: process.env.baseURL,
});
const useAxiosSecure = () => {
  const { setUser } = useAuth();
  const router = useRouter();
  useEffect(() => {
    // request
    const reqInterceptor = axiosSecure.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem("auth") || null;
        config.headers.Authorization = `Bearer ${token}`;
        return config;
      },
      (error) => Promise.reject(error)
    );

    //response
    const resInterceptor = axiosSecure.interceptors.response.use(
      (response) => response,
      async (error) => {
        const code = error.response?.status;
        console.log(code);
        if (!code || code === "401") {
          localStorage.removeItem("auth");
          setUser(null);
          router.push("/");
        }
        return Promise.reject(error);
      }
    );
    return () => {
      axiosSecure.interceptors.request.eject(reqInterceptor);
      axiosSecure.interceptors.response.eject(resInterceptor);
    };
  }, []);
  return axiosSecure;
};
export default useAxiosSecure;
