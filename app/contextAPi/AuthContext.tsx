"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
import useAxiosPublic from "../hooks/useAxiosPublic";

const AuthContext = createContext<any>(null);

export const AuthContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const api = useAxiosPublic();
  const [user, setUser] = useState({ name: "milon" });
  const [loading, setLoading] = useState(true);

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
          setUser(result.data.data);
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
    <AuthContext.Provider value={{ user, setUser, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
