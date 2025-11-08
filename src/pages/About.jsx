import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="max-w-3xl mx-auto px-6 py-10 bg-white rounded-xl shadow-md mt-10"
    >
      <h1 className="text-3xl font-bold text-gray-800 mb-4 text-center">
        About This Project
      </h1>

      <p className="text-gray-700 leading-relaxed text-lg text-center">
        This is a <span className="font-semibold text-blue-600">simple Blog app</span> 
        built with <span className="font-semibold text-green-600">React</span>, 
        <span className="font-semibold text-orange-500"> Firebase Realtime Database</span>, 
        and <span className="font-semibold text-purple-600">React Router</span>.
      </p>

      <p className="text-gray-700 leading-relaxed text-lg text-center mt-4">
        It demonstrates core concepts like 
        <span className="font-medium text-gray-900"> CRUD operations</span>, 
        <span className="font-medium text-gray-900"> filtering</span>, 
        <span className="font-medium text-gray-900"> dynamic data loading</span>, 
        and <span className="font-medium text-gray-900"> route-based navigation</span>.
      </p>

      
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="mt-6 text-center text-gray-500 text-sm italic"
      >
        Built with ❤️ by Jishan — using Tailwind CSS & Framer Motion.
      </motion.div>
    </motion.div>
  );
}
