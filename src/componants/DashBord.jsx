import { useMemo, useState } from "react";

import { PostForm } from "./PostForm";
import { PostGet } from "./PostGet";
import { useFatchPost } from "../hooks/usePostHook";

export function DashBord() {
  const [editingPost, setEditingPost] = useState(null);
  const [page, setPage] = useState(1);
  const limit = 4;

  const {
    data: posts = [],
    isLoading,
    error,
    refetch: loadPost,
  } = useFatchPost();

  const totalPages = Math.max(1, Math.ceil(posts.length / limit));

  const currentPosts = useMemo(() => {
    const startIndex = (page - 1) * limit;
    return posts.slice(startIndex, startIndex + limit);
  }, [posts, page]);

  if (isLoading) {
    return <div>Data is loding</div>;
  }

  if (error) {
    return <div>There is some Error</div>;
  }

  return (
    <>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <section className="lg:col-span-1 lg:sticky lg:top-24 space-y-4">
            <h2 className="text-2xl font-bold text-gray-[900] tracking-tight px-1">Create / Edit Post</h2>
            <PostForm loadPost={loadPost} editingPost={editingPost} setEditingPost={setEditingPost} />
          </section>

          <section className="lg:col-span-2 space-y-4">
            <div className="border-b border-gray-200 pb-3 flex items-center justify-between gap-3">
              <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Articles Feed</h2>
              <span className="text-sm font-medium text-gray-500">Page {page} / {totalPages}</span>
            </div>

            {currentPosts.length === 0 ? (
              <div className="bg-white border border-dashed border-gray-300 rounded-xl p-12 text-center text-gray-500 shadow-sm">
                No articles found. Use the panel on the left to write one!
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {currentPosts.map((post) => (
                    <PostGet
                      key={post.id}
                      post={post}
                      onEdit={setEditingPost}
                      loadPost={loadPost}
                    />
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-4">
                  <button
                    type="button"
                    onClick={() => setPage(1)}
                    disabled={page === 1}
                    className="bg-gray-200 text-gray-700 px-3 py-2 rounded-lg text-sm font-semibold disabled:opacity-50"
                  >
                    First
                  </button>

                  <div className="flex flex-wrap items-center justify-center gap-1">
                    {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
                      <button
                        key={pageNumber}
                        type="button"
                        onClick={() => setPage(pageNumber)}
                        aria-label={`Go to page ${pageNumber}`}
                        aria-current={page === pageNumber ? "page" : undefined}
                        className={`rounded-lg px-3 py-2 text-sm font-semibold ${
                          page === pageNumber
                            ? "bg-blue-600 text-white"
                            : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                        }`}
                      >
                        {pageNumber}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setPage(totalPages)}
                    disabled={page >= totalPages}
                    className="bg-blue-600 text-white px-3 py-2 rounded-lg text-sm font-semibold disabled:opacity-50"
                  >
                    Last
                  </button>
                </div>
              </>
            )}
          </section>
        </div>
      </main>
    </>
  );
}