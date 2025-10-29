import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Zayarat Packages | Karwane Aima",
  description: "Explore Ziyarat, Umrah, and Ashura pilgrimage packages",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-black text-white min-h-screen">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
