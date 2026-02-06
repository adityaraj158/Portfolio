import { FaGithub, FaInstagram, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="py-10 bg-black border-t border-green-400/20"
    >
      <div className="flex justify-center gap-8 text-3xl text-green-400">

        <a href="https://github.com/yourid"><FaGithub /></a>
        <a href="https://instagram.com/yourid"><FaInstagram /></a>
        <a href="https://wa.me/91XXXXXXXXXX"><FaWhatsapp /></a>

      </div>

      <p className="text-center text-gray-500 mt-4">
        © {new Date().getFullYear()} Aditya Raj
      </p>
    </footer>
  );
}
