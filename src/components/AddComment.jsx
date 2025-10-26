import pg from "pg";
import { revalidatePath } from "next/cache";

export default function AddComment({ id }) {
  async function handleSubmit(formData) {
    "use server";
    const { title, description } = Object.fromEntries(formData);

    const db = new pg.Pool({ connectionString: process.env.DB_CONN });
    await db.query(
      `INSERT INTO comments (title, description, realm_id) VALUES ($1, $2, $3)`,
      [title, description, id]
    );

    //  update instantly
    revalidatePath(`/posts/${id}`);
  }

  return (
    <div className="mb-4">
      <h3 className="text-lg font-bold mb-2">Add a Comment</h3>
      <form action={handleSubmit} className="flex flex-col gap-2">
        <input
          name="title"
          placeholder="Your name"
          required
          className="border p-1"
        />
        <textarea
          name="description"
          placeholder="Your comment"
          required
          className="border p-1"
        ></textarea>
        <button type="submit" className="bg-blue-600 text-white p-2 mt-2">
          Submit
        </button>
      </form>
    </div>
  );
}
