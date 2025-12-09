"use client"; // must be at top if we use usePathname

import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "../../components/Navbar";
import { usePathname } from "next/navigation";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({ children }) {
  const pathname = usePathname();

  // Routes where navbar should NOT show
  const hideNavbarRoutes = ["/signin", "/signup","/phone-verification","/verification-code","/email-verification","/id-verification","/create-password"];

  const shouldHideNavbar = hideNavbarRoutes.includes(pathname);

  return (
    <html lang="en">
      <body className={inter.className}>
        {!shouldHideNavbar && <Navbar />}
        {children}
      </body>
    </html>
  );
}
