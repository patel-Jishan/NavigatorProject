import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="bg-gray-100 shadow-md py-3 px-6 flex items-center gap-6"
    >
      <Link
        to="/"
        className="text-gray-800 font-medium hover:text-blue-600 transition-all duration-300"
      >
        Home
      </Link>

      <Link
        to="/about"
        className="text-gray-800 font-medium hover:text-blue-600 transition-all duration-300"
      >
        About
      </Link>

      <Link
        to="/create"
        className="text-gray-800 font-medium hover:text-blue-600 transition-all duration-300"
      >
        Create Data
      </Link>
    </motion.nav>
  );
}
