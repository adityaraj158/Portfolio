import Navbar from "../components/Navbar";
import "./globals.css";

export const metadata = {
  title: "Aditya Raj | Full Stack Developer",
  description: "Portfolio of Aditya Raj - Web Developer & Programmer",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-900 text-white scroll-smooth">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
