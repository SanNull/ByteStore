"use client"; // This is a client component 👆🏽

import styles from '../index.module.css';
import { signIn, useSession, signOut } from "next-auth/react";

export default function HomePage() {
  const { data: session } = useSession();

  return (
    <main className = {styles.main}>
      <div className = {styles.container}>
        <h1 className = {styles.title}>Teste login!</h1>
        <p className = "text-white">
          {session ? `Logged in as ${session.user?.email}` : "Not logged in"}
        </p>
        <button className = {styles.loginButton} onClick={() => signIn("google")}>Login with Google</button>
        <button className = {styles.loginButton} onClick={() => signOut()}>LogOut</button>
      </div>
    </main>
  );
}
