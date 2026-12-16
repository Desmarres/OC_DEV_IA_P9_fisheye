import styles from './not-found.module.css'
import Link from 'next/link';
import Header from './components/Header/Header';

export default function NotFound() {
    return (
        <>
            <Header />

            <main className={styles.notFound}>
                <h1>Page introuvable</h1>

                <p>
                    Désolé, la page que vous recherchez
                    n&apos;existe pas ou n&apos;est plus disponible.
                </p>

                <Link href="/">
                    Retourner à la page d&apos;accueil
                </Link>
            </main>
        </>
    );
}