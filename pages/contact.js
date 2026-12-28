import styles from '../styles/Home.module.css'
import {Container} from "react-bootstrap";

export default function Home() {
    return (
        <>
            <h1 className={styles.title}>
                Contact
            </h1>

            <hr />

            <Container>
                <p>If you want to get in touch, just shoot me an email:</p>
                <pre>lex (dot) w (dot) johnson (at) gmail (dot) com</pre>
                <p>As long as you're a real person and not a bot, I'll get back to you ASAP!</p>
            </Container>
        </>
    )
}
