import styles from '../styles/Home.module.css'
import Link from 'next/link'

export default function Nav() {
    return (
        <>
            <ul>
                <li><Link href='./'>About Me</Link></li>
                <li><Link href='./programming'>Programming Projects</Link></li>
                <li><Link href='./music'>Music Projects</Link></li>
                <li><Link href='./contact'>Contact</Link></li>
            </ul>
        </>
    )
}