import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";
import { ProtectedRouteWrapper } from "./route/ProtectedRoute";
import ReduxProvider from "./redux/provider/provider";
import { AuthContextProvider } from "./contextAPi/AuthContext";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Login",
  description: "This is an login page",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ReduxProvider>
          <AuthContextProvider>
            <ProtectedRouteWrapper>{children}</ProtectedRouteWrapper>
          </AuthContextProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
