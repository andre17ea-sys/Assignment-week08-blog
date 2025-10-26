import pg from "pg";
import AddComment from "@/components/AddComment";
import Comments from "@/components/Comments";

// post details, comments, add comment, dynamic route single post

export default async function Page({ params }) {
  const { id } = await params;

  const db = new pg.Pool({ connectionString: process.env.DB_CONN });

  const res = await db.query("SELECT * FROM realms WHERE id = $1", [id]);
  const post = res.rows[0];

  if (!post) {
    return (
      <div className="p-4">
        <p>Realm not found.</p>
      </div>
    );
  }

  return (
    <div className="p-4 max-w-3xl mx-auto">
      {/* post title, description */}
      <h2 className="text-2xl font-bold">{post.name}</h2>
      <p className="mb-4">{post.description}</p>

      {/* add comment form-server */}
      <AddComment id={id} />

      {/* comments list-server c */}
      <Comments id={id} />
    </div>
  );
}
