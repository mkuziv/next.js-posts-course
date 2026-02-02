export default async function getUserPosts(userId: string) {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts?userId=${userId}`,
    { next: { revalidate: 60 } },
    //ISR (Incremental Static Regeneration)
    // Next.js will invalidate the cache when a
    // request comes in, at most once every 60 seconds.
  );
  if (!res.ok) return undefined;

  return res.json();
}
