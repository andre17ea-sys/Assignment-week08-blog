"use client";

export default function DeletePostButton({ postId, handleDelete }) {
  return (
    <button
      onClick={() => handleDelete(postId)}
      className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
    >
      Delete Post
    </button>
  );
}
