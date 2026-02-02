import styles from "./page.module.scss";
import Link from "next/link";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>Hello world</h1>
        <Link href="/users">Users</Link>
      </main>
    </div>
  );
}
