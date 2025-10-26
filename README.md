# Fantasy Realms Blog

##

This project is a simple blog built with Next.js, featuring posts (called realms) and a comment system. Users can view posts, sort them ascending or descending, add new posts, comment on existing posts, and delete comments.

## Challenges

For this project I had several challenges..

1. Maximum call stack exceeded-  
   This error in `Comments.jsx` due to recursive calls in the component. Resolved by ensuring server actions (`deleteComment`) were top-level and passed correctly to client components, avoiding unnecessary loops.

2. Comments not appearing immediately-
   Initially, adding a comment or deleting one required refreshing the page to see updates. The solution was to use `revalidatePath("/posts/[id]")` inside server actions, ensuring the page fetched the latest data.

3. Redirect after adding a post-
   Users were not redirected to `/posts` after adding a new post. I fixed it by using `redirect` in server actions, combined optionally with `revalidatePath` for instant display in the posts list.

4. Sorting new posts correctly-
   Sorting in descending order initially did not show newly added posts at the top. Fixed by ensuring the sort uses the most recent DB data and the `sort-by` library.

5. Home page initial render errors-
   Layout errors appeared on the first load (`Invalid or unexpected token`). Fixed it by ensuring correct imports and component structure.

6. Initially, I had implemented the delete functionality only for comments, forgetting to add one for posts. After realizing, I added a server action to handle deleting posts directly from the /posts page. Upon first implementing it, I had an error because I was attempting to pass a function directly to a client component, which Next.js does not allow. I resolved this by defining the delete function as a top-level server action, using "use server" at the start of the function, and wrapping the delete button in a `<form action={deletePost}>`.` Additionally, I used revalidatePath("/posts") to immediately update the page after deletion without needing a manual refresh.

## Reflection

This project felt more complex and in places more commplicated than the others. I think I used the most stickers and graphics in this projesct. The most challenging part was managing data revalidation and understanding when the UI updates automatically versus requiring manual refresh. About the style part, for the first time I felt like giving up, and not much enthusiasm. I initially worked only with Tailwind, but I didn't got the desired results, so I split styling and turned to classic CSS. Plus, for the wanted results, Tailwind took me a lot of time to understand the "shortcuts" and how to make the correct combinations.

# SOURCES

🔎https://medium.com/@mohamedelfadhel.elhachemi/lets-build-a-blog-with-next-js-15-supabase-no-phd-required-45d13469e25c
🔎https://javascript.plainenglish.io/build-your-personal-blog-with-next-js-%EF%B8%8F-a-step-by-step-guide-c6e65ce3a7b2
🔎https://upstash.com/blog/blog-comments-nextjs13
🔎https://github.com/MRGRAVITY817/supabase-comments/tree/main
🔎https://www.compilenrun.com/docs/framework/nextjs/nextjs-database-integration/nextjs-postgresql-integration/
🔎https://nextjs.org/learn/dashboard-app/css-styling
🔎https://codeparrot.ai/blogs/nextjs-and-tailwind-css-2025-guide-setup-tips-and-best-practices

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
