import styles from '../styles/Home.module.css'
import {Container} from "react-bootstrap";
import Link from "next/link";

export default function Home() {
    return (
        <>
            <h1 className={styles.title}>
                Programming Projects
            </h1>

            <hr />

            <Container>
                <h2>Board Game Tracker</h2>
                <ul>
                    <li>View at <Link href={"https://board-game-tracker-kbud.onrender.com/"}>board-game-tracker-kbud.onrender.com</Link></li>
                </ul>

                <h2>Mini Melodies</h2>
                <ul>
                    <li>View at <Link href={"https://a3-lexjohnson.onrender.com/"}>a3-lexjohnson.onrender.com</Link> (currently broken, will fix soon)</li>
                </ul>

                <h2>Hotel Hell</h2>
                <ul>
                    <li>Work in progress - link coming soon!</li>
                </ul>

                <h2>Leora's Quest</h2>
                <ul>
                    <li>Play game at <Link href={"https://sircacto.itch.io/leoras-quest"}>sircacto.itch.io/leoras-quest</Link></li>
                </ul>

                <h2>Portfolio Website</h2>
                <ul>
                    <li>View at <Link href={"https://lex.datdec.com"}>lex.datdec.com</Link> (you're already here)</li>
                    <li>View source code on <Link href={"https://github.com/Legoman1342/portfolio"}>Github</Link></li>
                </ul>
            </Container>
        </>
    )
}
