import styles from "../styles/Home.module.css";
import Head from "next/head";
import TopBar from "./top_bar";

export default function Layout({ children }) {
    return (
        <div className={styles.container}>
            <Head>
                <title>Lex Johnson</title>
                <meta name="description" content="Lex Johnson's portfolio website"/>
                <link rel="icon" href="favicon.ico"/>
            </Head>

            <TopBar/>

            <main className={styles.main}>
                {children}
            </main>
        </div>
    )
}