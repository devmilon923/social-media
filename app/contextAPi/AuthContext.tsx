"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
import useAxiosPublic from "../hooks/useAxiosPublic";
import { useDispatch, useSelector } from "react-redux";
import { setToken, setUser } from "../redux/userSlice";

const AuthContext = createContext<any>(null);

export const AuthContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const api = useAxiosPublic();
  // const [user, setUser] = useState({ name: "milon" });
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  useEffect(() => {
    const authToken = localStorage.getItem("auth") || null;
    if (authToken) {
      const fetchUser = async () => {
        try {
          const result = await api.get("/auth/my-profile", {
            headers: {
              Authorization: `Bearer ${authToken}`,
            },
          });
          dispatch(setUser(result.data.data));
          dispatch(setToken(authToken));
        } catch (error) {
          console.error("Failed to fetch user:", error);
        } finally {
          setLoading(false);
        }
      };

      fetchUser();
    } else {
      setLoading(false);
    }
  }, [api]);

  return (
    <AuthContext.Provider value={{ loading }}>{children}</AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
