import { Manrope } from "next/font/google";
import Navbar from "./components/Header";
import "./globals.css";
import Providers from "./components/Session";
import { ReactQueryProvider } from "../../src/layouts/provider";
import { Toaster } from "@/components/ui/sonner";
import LoginModal from "./components/modals/LoginModal";
import NextTopLoader from "nextjs-toploader";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata = {
  title: "Tours and Adventures",
  icons: {
    icon: "/assets/pizza.png",
  },
  description: "...",
};




export default function RootLayout({ children }) {

 
  return (
    <html lang="en" className={manrope.className}>
      <head>
        <meta name="description" content={metadata.description} />
      </head>
      <body className="overflow-x-hidden background-image">
        <Providers>
         <NextTopLoader  color="7A288A" height={4}/>
          <Navbar />
          <Toaster position="top-center"/>
          <ReactQueryProvider>{children}</ReactQueryProvider>
          <LoginModal/>
          </Providers>
        {/* <Footer/> */}
      </body>
    </html>
  );
}
