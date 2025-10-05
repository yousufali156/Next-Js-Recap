/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-expressions */
import React from "react";
import Link from "next/link";

// Fetch posts from API
async function getPosts() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  {
    cache:"force-cache"
  }
  if (!res.ok) throw new Error("Failed to fetch posts");
  return res.json();
}

const PostsPage = async () => {
  const posts = await getPosts();

  return (
    <section className="pt-24 pb-16 px-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-10">📚 Latest Posts</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.slice(0, 12).map((post: any) => (
          <div
            key={post.id}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 p-6 border border-gray-100"
          >
            <h2 className="text-xl font-semibold text-gray-800 mb-3 line-clamp-2">
              {post.title}
            </h2>
            <p className="text-gray-600 text-sm mb-5 line-clamp-3">
              {post.body}
            </p>
            <Link
              href={`/posts/${post.id}`}
              className="inline-block text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
            >
              Read More →
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PostsPage;
