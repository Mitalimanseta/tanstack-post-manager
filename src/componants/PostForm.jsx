import { useForm } from "react-hook-form";
import { useState, useEffect } from "react";
import { FaPenToSquare, FaFloppyDisk, FaXmark } from "react-icons/fa6";
import toast from "react-hot-toast";
import { useCreatePost, useUpdatePost } from "../hooks/usePostHook"; 

export function PostForm({ editingPost, setEditingPost }) {
  const [isSave, setIsSave] = useState(true);
  const { register, handleSubmit, formState: { errors }, reset } = useForm({ mode: 'onChange' });
  
  const createPostMutation = useCreatePost();
  const updatePostMutation = useUpdatePost();

  useEffect(() => {
    if (editingPost) {
      reset({ title: editingPost.title || "", body: editingPost.body || "" });
      setIsSave(false);
    } else {
      reset({ title: "", body: "" });
      setIsSave(true);
    }
  }, [editingPost, reset]);

  function onSubmit(data) {
    if (editingPost) {
      updatePostMutation.mutate(
        { id: editingPost.id, data }, 
        {
          onSuccess: () => {
            toast.success("Post updated successfully");
            setEditingPost(null);
          },
        }
      );
    } else {
      createPostMutation.mutate(data, {
        onSuccess: () => {
          toast.success("Post saved successfully");
          reset({ title: "", body: "" });
        },
      });
    }
  }

  const isPending = createPostMutation.isPending || updatePostMutation.isPending;

  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
      <div className="mb-4">
        <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2 py-3">
          <span className="text-blue-600">{ isSave ? <FaPenToSquare /> : <FaFloppyDisk /> }</span>
          {isSave ? "Save Data" : "Edit Data"}
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">Post Title</label>
            <input 
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              {...register("title", { required: "Title is required" })} 
              type="text"
              placeholder="Enter title Here "
            />
            {errors.title && <p className="text-xs text-red-600 mt-1">{errors.title.message}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">Content Body</label>
            <textarea 
              rows={6} 
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              {...register("body", { required: "Body content is required" })} 
              placeholder="Enter Your Post detail" 
            />
            {errors.body && <p className="text-xs text-red-600 mt-1">{errors.body.message}</p>}
          </div>

          <div className="flex items-center space-x-2 pt-2">
            <button
              className="flex-1 text-white font-medium py-2 px-4 rounded-lg text-sm transition shadow-sm bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
              type="submit"
              disabled={isPending}
            >
              {isPending ? "Processing..." : isSave ? "Save" : "Update"}
            </button>

            {!isSave && (
              <button
                type="button"
                onClick={() => typeof setEditingPost === 'function' && setEditingPost(null)}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded-lg text-sm transition flex items-center gap-2"
              >
                <FaXmark />
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
