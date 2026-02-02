import getUser from "@/lib/getUser";
import getUserPosts from "@/lib/getUserPosts";
import { Suspense } from "react";
import UserPosts from "./components/UserPosts";
import { Metadata } from "next";
import getAllUsers from "@/lib/getAllUsers";
import { notFound } from "next/navigation";

type Params = {
  params: {
    userId: string;
  };
};
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { userId } = await params;
  const userData: Promise<User> = await getUser(userId);
  const user: User = await userData;

  if (!user?.name) {
    return {
      title: "User Not Found",
    };
  }

  return {
    title: user.name,
    description: `This is the page of ${user.name}`,
  };
}
export default async function UserPage({ params }: Params) {
  const { userId } = await params;
  const userData: Promise<User> = getUser(userId);
  const userPostsData: Promise<Post[]> = getUserPosts(userId);

  // const [user, userPosts] = Promise.all([userData, userPostsData]);

  const user = await userData;

  if (!user?.name) return notFound();
  return (
    <>
      <h2>{user.name}</h2>
      <br />
      <Suspense fallback={<h2>Loading...</h2>}>
        <UserPosts promise={userPostsData} />
      </Suspense>
    </>
  );
}

// generateStaticParams transform from server-rendered on demand(Dynamic)
// to prerendered as static HTML(SSG)

export async function generateStaticParams() {
  const userData: Promise<User[]> = getAllUsers();
  const users = await userData;
  return users.map((user) => ({ userId: user.id.toString() }));
}
