import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const listVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.06, delayChildren: 0.04 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0 },
  exit: {
    opacity: 0,
    y: -10,
    height: 0,
    margin: 0,
    padding: 0,
    transition: { height: { duration: 0.25 }, opacity: { duration: 0.18 } },
  },
};

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [filter, setFilter] = useState("");
  const [expandedPostId, setExpandedPostId] = useState(null);
  const [editPostId, setEditPostId] = useState(null);
  const [editForm, setEditForm] = useState({ title: "", body: "" });

  useEffect(() => {
    async function fetchData() {
      let res = await fetch(
        "https://navigatorproject-c37e8-default-rtdb.firebaseio.com/posts.json"
      );
      let data = await res.json();
      if (data) {
        const postArray = Object.keys(data).map((id) => ({ id, ...data[id] }));
        setPosts(postArray);
      }
    }
    fetchData();
  }, []);

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(filter.toLowerCase())
  );

  const toggleReadMore = (id) => setExpandedPostId(expandedPostId === id ? null : id);

  const deletePost = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this post?");
    if (!confirmDelete) return;

    await fetch(
      `https://navigatorproject-c37e8-default-rtdb.firebaseio.com/posts/${id}.json`,
      { method: "DELETE" }
    );

    setPosts((p) => p.filter((post) => post.id !== id));
  };

  const startEdit = (post) => {
    setEditPostId(post.id);
    setEditForm({ title: post.title, body: post.body });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm((s) => ({ ...s, [name]: value }));
  };

  const saveEdit = async (id) => {
    await fetch(
      `https://navigatorproject-c37e8-default-rtdb.firebaseio.com/posts/${id}.json`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editForm),
      }
    );
    setPosts((p) => p.map((post) => (post.id === id ? { ...post, ...editForm } : post)));
    setEditPostId(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 px-6 py-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
            Blog Posts
          </h1>
          <div className="h-1 w-24 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-6"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <input
            type="text"
            placeholder="🔍 Search posts by title..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full sm:w-1/2 mb-8 px-5 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 shadow-sm hover:shadow-md bg-white"
          />
        </motion.div>

        <motion.div
          variants={listVariants}
          initial="hidden"
          animate="show"
          className="space-y-6"
        >
          <AnimatePresence>
            {filteredPosts.length > 0 ? (
              filteredPosts.map((post) => (
                <motion.div
                  key={post.id}
                  variants={itemVariants}
                  initial="hidden"
                  animate="show"
                  exit="exit"
                  layout
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-2xl p-6 border border-gray-100 transition-all duration-300 hover:border-blue-200"
                >
                  {editPostId === post.id ? (
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.18 }}
                      className="bg-gradient-to-br from-gray-50 to-blue-50 p-6 rounded-xl border-2 border-blue-200"
                    >
                     <input
                        type="text"
                        name="title"
                        value={editForm.title}
                        onChange={handleEditChange}
                        className="w-full md:w-3/4 mb-4 px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200 shadow-sm"
                        placeholder="Edit Title"
                      />
                      <textarea
                        name="body"
                        value={editForm.body}
                        onChange={handleEditChange}
                        className="w-full md:w-3/4 mb-5 px-4 py-3 border-2 border-gray-300 rounded-xl h-32 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200 shadow-sm resize-none"
                        placeholder="Edit Body"
                      />
                      <div className="flex flex-wrap gap-3">
                        <motion.button
                          onClick={() => saveEdit(post.id)}
                          whileHover={{ scale: 1.05, y: -2 }}
                          whileTap={{ scale: 0.95 }}
                          className="px-5 py-2.5 bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all duration-200"
                        >
                        💾 Save
                        </motion.button>
                        <motion.button
                          onClick={() => setEditPostId(null)}
                          whileHover={{ scale: 1.05, y: -2 }}
                          whileTap={{ scale: 0.95 }}
                          className="px-5 py-2.5 bg-gradient-to-r from-gray-500 to-gray-600 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all duration-200"
                        >
                          ❌ Cancel
                        </motion.button>
                      </div>
                    </motion.div>
                  ) : (
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-gray-800 mb-3 hover:text-blue-600 transition-colors duration-200">
                          {post.title}
                        </h3>

                        <div className="mt-2 text-gray-700 leading-relaxed">
                          <AnimatePresence initial={false}>
                            {expandedPostId === post.id ? (
                              <motion.p
                                key="full"
                                layout
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.22 }}
                                className="whitespace-pre-wrap text-base"
                              >
                                {post.body}
                              </motion.p>
                            ) : (
                              <motion.p
                                key="short"
                                layout
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.16 }}
                                className="text-base"
                              >
                                {post.body.length > 120 ? post.body.slice(0, 120) + "..." : post.body}
                              </motion.p>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>

                      <div className="flex-shrink-0 flex flex-col gap-3 items-end">
                        <motion.button
                          onClick={() => toggleReadMore(post.id)}
                          whileHover={{ scale: 1.05, x: 5 }}
                          whileTap={{ scale: 0.95 }}
                          className="text-sm font-medium text-blue-600 underline hover:text-blue-800 transition-colors duration-200"
                        >
                          {expandedPostId === post.id ? "Show Less ▲" : "Read More ▼"}
                        </motion.button>

                        <motion.button
                          onClick={() => startEdit(post)}
                          whileHover={{ scale: 1.05, y: -2 }}
                          whileTap={{ scale: 0.95 }}
                          className="px-4 py-2 text-sm bg-gradient-to-r from-yellow-400 to-yellow-500 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
                        >
                          ✏️ Edit
                        </motion.button>

                        <motion.button
                          onClick={() => deletePost(post.id)}
                          whileHover={{ scale: 1.05, y: -2 }}
                          whileTap={{ scale: 0.92 }}
                          className="px-4 py-2 text-sm bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
                        >
                          🗑️ Delete
                        </motion.button>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center mt-16 p-12 bg-white rounded-2xl shadow-lg border border-gray-100"
              >
                <p className="text-gray-600 text-lg font-medium">📭 No posts found.</p>
                <p className="text-gray-400 text-sm mt-2">Try adjusting your search criteria.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}