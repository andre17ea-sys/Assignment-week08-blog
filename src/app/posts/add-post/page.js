import pg from "pg";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export default function Page() {
  async function handleSubmit(formData) {
    "use server";
    const { name, description } = Object.fromEntries(formData);

    const db = new pg.Pool({ connectionString: process.env.DB_CONN });
    await db.query("INSERT INTO realms (name, description) VALUES ($1, $2)", [
      name,
      description,
    ]);

    // revalidate-new post
    revalidatePath("/posts");

    redirect("/posts"); // redirect after add
  }

  return (
    <div className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden p-4">
      {/* bgd img */}
      <div
        className="absolute inset-0 bg-cover bg-center -z-10"
        style={{ backgroundImage: "url('/images/book.avif')" }}
      ></div>

      {/* left grad */}
      <div className="absolute top-0 left-0 h-full w-20 md:w-40 bg-gradient-to-r from-white/100 to-transparent -z-5"></div>

      {/* right grad */}
      <div className="absolute top-0 right-0 h-full w-20 md:w-40 bg-gradient-to-l from-white/100 to-transparent -z-5"></div>

      {/* form container */}
      <div className="relative z-10 w-full max-w-3xl bg-white/60 p-20 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">
          Add a New Realm/Post
        </h2>
        <form action={handleSubmit} className="flex flex-col gap-3">
          <input
            name="name"
            placeholder="Realm Name"
            required
            className="border p-6 rounded"
          />
          <textarea
            name="description"
            placeholder="Description"
            required
            className="border p-10 rounded"
          ></textarea>
          <button
            type="submit"
            className="bg-blue-500 text-white p-2 rounded hover:bg-blue-800 transition"
          >
            Add Realm
          </button>
        </form>
      </div>
    </div>
  );
}
