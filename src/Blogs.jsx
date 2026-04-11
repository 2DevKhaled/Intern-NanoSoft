import { useEffect, useState } from "react";

const BASE_URL = "https://account.now-ye.com";

function Blogs() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch(`${BASE_URL}/api/v1/blog/posts`)
      .then((res) => res.json())
      .then((data) => setPosts(data.data || data));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f0f0f] to-[#1a1a1a] text-white">
      {/* Navbar */}

      {/* Content */}
      <div className="max-w-6xl mx-auto p-6">
        <h2 className="text-3xl font-bold mb-8">اخر المقالات</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post) => (
            <div
              key={post.id}
              className="group rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-lg hover:border-white/20 transition duration-300"
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={post.image?.medium}
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-lg font-semibold mb-2 line-clamp-2 group-hover:text-gray-200">
                  {post.title}
                </h3>

                <p className="text-gray-400 text-sm line-clamp-3">
                  {post.summary}
                </p>

                <div className="mt-5 flex justify-between items-center">
                  <span className="text-xs text-gray-500">
                    {post.created_at}
                  </span>

                  <button className="text-sm font-medium text-white/80 group-hover:text-white transition">
                    Read More →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Blogs;
