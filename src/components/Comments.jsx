import pg from "pg";
import DeleteButton from "./DeleteButton";
import { revalidatePath } from "next/cache";

export default async function Comments({ id }) {
  const db = new pg.Pool({ connectionString: process.env.DB_CONN });

  const res = await db.query(
    "SELECT * FROM comments WHERE realm_id = $1 ORDER BY id DESC",
    [id]
  );
  const comments = res.rows || [];

  // server -delete comment
  async function deleteComment(commentId, realmId) {
    "use server";
    const db2 = new pg.Pool({ connectionString: process.env.DB_CONN });
    await db2.query("DELETE FROM comments WHERE id = $1", [commentId]);

    //revalidate current post-updates instantly
    revalidatePath(`/posts/${realmId}`);
  }

  return (
    <div className="mt-6">
      <h4 className="font-semibold mb-2">Comments</h4>
      <div className="flex flex-col gap-2">
        {comments.length === 0 ? (
          <p className="text-gray-600">No comments yet.</p>
        ) : (
          comments.map((comment) => (
            <div
              key={comment.id}
              className="border p-2 rounded flex justify-between items-center"
            >
              <div>
                <p className="font-bold">{comment.title}</p>
                <p>{comment.description}</p>
              </div>

              <DeleteButton
                commentId={comment.id}
                realmId={id}
                handleDelete={deleteComment}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}
