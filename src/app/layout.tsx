import type { Metadata } from "next";
import "./globals.css";
import Navber from "./shared/Navber/Navber";
import Footer from "./shared/Footer/Footer";
import { poppins } from "@/lib/font";
import NextAuthProvider from "./providers/NextAuthProvider";

export const metadata: Metadata = {
  title: { default: "Happy Shop", template: "%s | Happy Shop" },
  description: "Bangladesh Fashion Shop",
};

export default function RootLayout({ children, }: Readonly<{ children: React.ReactNode; }>) {
  return (
    <html lang="en" className="bg-white" >
        <body className={`${poppins.className} relative antialiased max-w-[1440px] w-full md:px-2 mx-auto min-h-screen bg-slate-100`} >
         
         <main>
          <NextAuthProvider>
           <Navber />
           <div>
            {children}
           </div>
          </NextAuthProvider>
         </main>

         <Footer/>
        </body>
    </html>
  );
}
