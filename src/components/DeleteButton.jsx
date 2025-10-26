"use client";

// client btn ->  server call
export default function DeleteButton({ commentId, realmId, handleDelete }) {
  return (
    <button
      className="text-red-600 mt-2 hover:text-red-800"
      onClick={async () => {
        await handleDelete(commentId, realmId);
      }}
    >
      Delete
    </button>
  );
}
