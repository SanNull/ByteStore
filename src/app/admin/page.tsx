import styles from '../index.module.css';
import { redirect } from "next/navigation";
import { auth } from "~/server/auth";

export default  async function HomePage() {
  
    const session = await auth();
    if (!session?.user) redirect("/login");
    if (!session?.user?.admin) redirect("/");

    return (
        <main className = {styles.main}>
        <div className = {styles.container}>
            <h1 className = {styles.title}>Essa é uma página de administração!</h1>
            <p className = "text-white">
            {session ? `The admin Logged in as ${session.user?.email}` : "Not logged in"}
            </p>
        </div>
        </main>
    );
}