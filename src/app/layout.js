import "./globals.css";
import NavBar from "@/components/NavBar";

export const metadata = {
  title: "Fantasy Realms Blog",
  description:
    "A simple Next.js blog project with fantasy realms/posts/comments",
};

// server- root layout-nav bar to each page-place children inside centered main

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        {/* smooth r */}
        <NavBar />
        <main className="max-w-4xl mx-auto">{children}</main>
      </body>
    </html>
  );
}
