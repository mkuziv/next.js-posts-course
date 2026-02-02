import { Metadata } from "next";
import getAllUsers from "@/lib/getAllUsers";
import Link from "next/link";
import React from "react";

export const metadata: Metadata = {
  title: "Users",
};

export default async function UsersPage() {
  const userData: Promise<User[]> = getAllUsers();
  const users = await userData;
  console.log("hello");

  const content = (
    <section>
      <h2>
        <Link href="/">Back to Home</Link>
      </h2>
      <br />
      {users.map((user) => {
        return (
          <React.Fragment key={user.id}>
            <p>
              <Link href={`/users/${user.id}`}>{user.name}</Link>
            </p>
          </React.Fragment>
        );
      })}
    </section>
  );
  return content;
}
