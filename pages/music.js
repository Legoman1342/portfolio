import styles from '../styles/Home.module.css'
import Link from "next/link";
import {Container} from "react-bootstrap";

export default function Home() {
    return (
        <>
            <h1 className={styles.title}>
                Music Projects
            </h1>

            <hr />

            <Container>
                <h2>Race Against Time</h2>
                <ul>
                    <li>Listen at <Link href={"https://youtu.be/G5AYru2xoYg"}>youtu.be/G5AYru2xoYg</Link></li>
                </ul>

                <h2>Go! Fight! Win!</h2>
                <ul>
                    <li>Regular version: <Link href={"https://youtu.be/VjBZJRVD-8s"}>youtu.be/VjBZJRVD-8s</Link></li>
                    <li>Calm version: <Link href={"https://youtu.be/Ugjt4LO5Sts"}>youtu.be/Ugjt4LO5Sts</Link></li>
                </ul>

                <h2>The Moon (from DuckTales)</h2>
                <ul>
                    <li>Listen at <Link href={"https://youtu.be/kuu8cOMLyvg?t=32"}>youtu.be/kuu8cOMLyvg?t=32</Link></li>
                </ul>

                <h2>Tropicala (from Stardew Valley)</h2>
                <ul>
                    <li>Listen at <Link href={"https://youtu.be/K_pExBe_NFs?t=2405"}>youtu.be/K_pExBe_NFs?t=2405</Link></li>
                </ul>

                <h2>Rainbow Road (medley from Mario Kart)</h2>
                <ul>
                    <li>Link coming soon!</li>
                </ul>
            </Container>
        </>
    )
}
