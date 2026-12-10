import Image from "next/image";
import styles from "./page.module.css";

import Link from "next/link";

export default function HomePage() {
  return (
    <div>
      <h1>Learning Platform</h1>

      <Link href="/login">
        Login
      </Link>

      <br />

      <Link href="/my-courses">
        My Courses
      </Link>
    </div>
  );
}