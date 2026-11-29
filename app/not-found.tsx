
import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <main className={styles.container}>
      <h1 className={styles.title}>404 - Page not found</h1>

      <p className={styles.description}>
        Sorry, the page you are looking for does not exist.
      </p>

      <Link href="/notes/filter/all" className={styles.link}>
        Back to notes
      </Link>
    </main>
  );
}
