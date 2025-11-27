import { Outfit } from "next/font/google";
import "./globals.css";
import AuthProvider from "@/providers/AuthProvider";
import TanStackProvider from "@/providers/TanStackProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Toaster } from "react-hot-toast";

const outfit = Outfit({ subsets: ["latin"] });

export const metadata = {
  title: "Eventoria | Luxury Event Management",
  description: "Discover and manage exclusive events with Eventoria.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="luxury">
      <body className={outfit.className}>
        <AuthProvider>
          <TanStackProvider>
            <Navbar />
            <div className="min-h-screen flex flex-col pt-16">
              <main className="grow">{children}</main>
              <Footer />
            </div>
            <Toaster position="top-center" reverseOrder={false} />
          </TanStackProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
