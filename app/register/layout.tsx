import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Register",
  description: "This is an register page",
};

export default function Register({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
