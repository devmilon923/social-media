"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "../contextAPi/AuthContext";
import { useDispatch } from "react-redux";

const privateRoutes = ["/dashboard"];
const publicAuthRoutes = ["/", "/register"];

export function ProtectedRouteWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { loading } = useAuth();
  
  useEffect(() => {
    const token = localStorage.getItem("auth");
    const isPrivate = privateRoutes.some((route) => pathname.startsWith(route));
    const isPublicAuth = publicAuthRoutes.includes(pathname);

    if (isPrivate && !token) {
      router.push("/");
    }

    if (isPublicAuth && token) {
      router.push("/dashboard");
    }
  }, [pathname, router]);

  if (loading) {
    return <>Loading...</>;
  }

  return <>{children}</>;
}
