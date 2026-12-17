"use client"; // This is a client component 👆🏽

import styles from './index.module.css';
import {useSession} from "next-auth/react";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const { data: session } = useSession();
  const router = useRouter();

  function handleLoginClick() {
    router.push("/login");
  }

  function handleComprasClick() {
    router.push("/compras");
  }

  return (
    <main className = {styles.main}>
      <div className = {styles.container}>
        <h1 className = {styles.title}>Homepage!</h1>
        <p className = "text-white">
          {session ? `Logged in as ${session.user?.email}` : "Not logged in"}
        </p>
        <button className = {styles.loginButton} onClick={() => handleLoginClick()}>Login</button>
        <button className = {styles.loginButton} onClick={() => handleComprasClick()}>Minhas Compras</button>
      </div>
    </main>
  );
}
