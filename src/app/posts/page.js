import pg from "pg";
import Link from "next/link";
import sortBy from "sort-by";
import { revalidatePath } from "next/cache";
import "./PostsPage.css";

// server  for delete post
async function deletePost(formData) {
  "use server";
  const { postId } = Object.fromEntries(formData);

  const db = new pg.Pool({ connectionString: process.env.DB_CONN });
  await db.query("DELETE FROM realms WHERE id = $1", [postId]);

  revalidatePath("/posts");
}

//map post img
const postImages = {
  1: "/images/neverland.jpg",
  2: "/images/wonderland.jpg",
  3: "/images/atlantis.jpg",
  4: "/images/valhalla.jpg",
  5: "/images/neverland.jpg",
  6: "/images/wonderland.jpg",
  7: "/images/atlantis.jpg",
  8: "/images/valhalla.jpg",
};

export default async function Posts({ searchParams }) {
  const params = await searchParams;
  const sortOrder = params?.sortBy || "asc";

  const db = new pg.Pool({ connectionString: process.env.DB_CONN });
  const res = await db.query("SELECT * FROM realms");
  let realms = res.rows || [];

  realms.sort(sortBy("id"));
  if (sortOrder === "desc") realms.reverse();

  return (
    <div className="posts-background  ">
      {/*bgd */}

      {/*left-right grad */}
      <div className="absolute top-0 left-0 h-full w-10 md:w-20 bg-gradient-to-r from-white/80 to-transparent -z-5"></div>
      <div className="absolute top-0 right-0 h-full w-10 md:w-20 bg-gradient-to-l from-white/80 to-transparent -z-5"></div>

      {/* title */}
      <h2 className="text-3xl font-bold text-center my-8 text-sky-950 shadow-md">
        All Realms
      </h2>

      {/* sort btn */}
      <div className="mb-6 flex gap-4">
        <Link href="/posts?sortBy=asc">
          <button className="px-3 py-1 bg-violet-700 rounded hover:bg-sky-700">
            Sort Asc
          </button>
        </Link>
        <Link href="/posts?sortBy=desc">
          <button className="px-3 py-1 bg-violet-700 rounded  hover:bg-sky-700">
            Sort Desc
          </button>
        </Link>
      </div>

      {/* list posts */}
      <div className="posts-grid">
        {realms.map((realm) => (
          <div
            key={realm.id}
            className="post-card"
            style={{
              backgroundImage: `url(${
                postImages[realm.id] || "/images/newPost.webp"
              })`,
            }}
          >
            <div className="post-content">
              <h3 className="font-semibold text-xl text-yellow-300">
                {realm.name}
              </h3>
              <p>{realm.description}</p>

              <div className="flex gap-2 mt-2">
                <Link
                  href={`/posts/${realm.id}`}
                  className="text-blue-500 hover:underline"
                >
                  Read more
                </Link>
                <form action={deletePost}>
                  <input type="hidden" name="postId" value={realm.id} />
                  <button
                    type="submit"
                    className="px-2 py-1 bg-red-400 text-white rounded hover:bg-red-700"
                  >
                    Delete
                  </button>
                </form>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
