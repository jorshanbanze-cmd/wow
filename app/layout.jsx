import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "Karwane Voice",
  description: "Travel & Zayarat Packages",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-black text-white">
        <Navbar />
        <main className="pt-24">{children}</main> {/* push content below navbar */}
      </body>
    </html>
  );
}
