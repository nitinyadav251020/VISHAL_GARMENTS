import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import { CartProvider } from "@/context/CartContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

export const metadata = {
  title: "Vishal Garments | Premium Men's Fashion in Shikohabad",
  description:
    "Vishal Garments - Premium men's clothing store in Shikohabad, Uttar Pradesh. Quality shirts, jeans, t-shirts, shoes and more at affordable prices.",
  keywords: [
    "Vishal Garments",
    "men's clothing Shikohabad",
    "garment shop Shikohabad",
    "mens fashion",
    "shirts",
    "jeans",
    "t-shirts",
  ],
  openGraph: {
    title: "Vishal Garments | Premium Men's Fashion in Shikohabad",
    description:
      "Premium men's clothing store in Shikohabad. Quality products at affordable prices with delivery available.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="bg-white text-dark-900 antialiased">
        <CartProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}