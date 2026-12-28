import styles from '../styles/Home.module.css'
import {Container} from "react-bootstrap";

export default function Home() {
    return (
        <>
            <h1 className={styles.title}>
                Lex Johnson
            </h1>

            <Container>
                <p className={styles.description}>
                    I'm Lex Johnson, a computer science major in my senior year at Worcester Polytechnic Institute.
                </p>
                <p>
                    My main areas of focus are software development and game development, but I'm
                    also interested in other jobs in the field of computer science. I'm comfortable with all
                    sorts of technology thanks to my education and upbringing, and I have plenty of experience
                    with project organization and team collaboration from the projects I've completed
                    throughout school. I also serve as the vice president of the WPI Video Game Orchestra, and
                    I enjoy playing drums with various music groups and writing music in my free time.
                </p>
            </Container>
        </>
    )
}
