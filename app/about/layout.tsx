import React from "react";
import styles from './styles.module.scss';
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Important description",
}

export default function AboutLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <nav>About Navbar</nav>
      <main className={styles.main}>{children}</main>
    </>
  );
}
