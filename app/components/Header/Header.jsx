import Image from "next/image";
import styles from "./Header.module.css";
import Link from "next/link";

export default function Header({ children }) {
    return (
        <header className={styles.header}>
            <Link href="/" aria-label="Page d'accueil de Fisheye">
                <Image
                    src="/icons/logo.svg"
                    alt=""
                    width={200}
                    height={50}
                />
            </Link>
            {children}
        </header>
    );
}