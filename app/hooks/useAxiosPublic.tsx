"use client";
import axios from "axios";

const axiosSecure = axios.create({
  baseURL: process.env.NEXT_PUBLIC_baseURL,
});
const useAxiosPublic = () => {
  return axiosSecure;
};
export default useAxiosPublic;
