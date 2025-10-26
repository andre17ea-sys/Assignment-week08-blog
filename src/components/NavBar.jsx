import Link from "next/link";

// server- home, posts, add post
export default function NavBar() {
  return (
    <nav
      className="
        flex flex-col md:flex-row      /* vertical on mobile, horizontal on medium+ screens */
        justify-between 
        items-center 
        bg-gray-900 
        p-4 
        text-white 
        shadow-md                     {/* added a shadow for better separation */}
      "
    >
      {/* title */}
      <h1
        className="
          text-3xl 
          font-bold 
          mb-2 md:mb-0               {/* margin-bottom on mobile, removed on desktop */}
        "
      >
        Fantasy Realms Blog
      </h1>

      {/* nav links */}
      <div
        className="
          flex flex-col md:flex-row     {/* stack links vertically on mobile, horizontally on desktop */}
          gap-2 md:gap-6                {/* smaller gap on mobile, larger on desktop */}
          text-lg
        "
      >
        <Link href="/" className="hover:text-yellow-400 transition-colors">
          Home
        </Link>

        <Link href="/posts" className="hover:text-yellow-400 transition-colors">
          Realms
        </Link>

        <Link
          href="/posts/add-post"
          className="hover:text-yellow-400 transition-colors"
        >
          Add Realm
        </Link>
      </div>
    </nav>
  );
}
