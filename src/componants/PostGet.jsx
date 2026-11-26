import { FaPen, FaTrash } from "react-icons/fa6";
import toast from 'react-hot-toast';
import { useDeletePost } from "../hooks/usePostHook"; 

export function PostGet({ post, onEdit }) {
    const deletePostMutation = useDeletePost();

    function onDelete() {
        toast((t) => (
            <div className="flex items-center gap-3">
                <span>Delete this post?</span>
                <div className="flex gap-2">
                    <button
                        onClick={() => {
                            deletePostMutation.mutate(post.id);
                            toast.dismiss(t.id);
                            toast.success('Post deleted successfully');
                        }}
                        className="bg-red-600 text-white px-2 py-1 rounded text-xs font-semibold"
                    >
                        Yes
                    </button>
                    <button
                        onClick={() => toast.dismiss(t.id)}
                        className="bg-gray-200 text-gray-700 px-2 py-1 rounded text-xs font-semibold"
                    >
                        No
                    </button>
                </div>
            </div>
        ), {
            duration: 5000,
            style: {
                borderRadius: '12px',
                background: '#1f2937',
                color: '#fff',
                padding: '12px 16px',
            },
        });
    }

    return (
        <article className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between h-full">
            <div>
                <div className="flex justify-between items-start gap-2 mb-2">
                    <h3 className="font-bold text-gray-900 text-base line-clamp-1">
                        {post.title}
                    </h3>
                </div>
                <p className="text-sm text-gray-600 line-clamp-3 mb-4">
                    {post.body}
                </p>
            </div>
            
            <div className="flex items-center justify-end space-x-2 border-t border-gray-100 pt-3">
                <button
                    type="button"
                    onClick={() => typeof onEdit === 'function' && onEdit(post)}
                    className="text-xs font-semibold text-blue-600 hover:text-blue-800 bg-blue-50 px-3 py-1.5 rounded transition flex items-center gap-1"
                >
                    <FaPen className="text-[10px]" />
                    Edit
                </button>

                <button
                    type="button"
                    onClick={onDelete}
                    disabled={deletePostMutation.isPending}
                    className="text-xs font-semibold text-red-600 hover:text-red-800 bg-red-50 px-3 py-1.5 rounded transition disabled:opacity-50 flex items-center gap-1"
                >
                    <FaTrash className="text-[10px]" />
                    {deletePostMutation.isPending ? "Deleting..." : "Delete"}
                </button>
            </div>
        </article>
    );
}
