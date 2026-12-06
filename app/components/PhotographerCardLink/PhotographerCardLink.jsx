import Link from "next/link";
import styles from "./PhotographerCardLink.module.css";
import Image from "next/image";

export default function PhotographerCardLink({ id, name, portrait }) {
    return (
        <Link
            href={`/photographer/${id}`}
            className={styles.photographerLink}
        >
            <div className={styles.imageContainer}>
                <Image
                    src={`/${portrait}`}
                    alt={`Portrait de ${name}`}
                    className={styles.portrait}
                    fill
                    sizes="200px"
                />
            </div>

            <h2 className={styles.title}>
                {name}
            </h2>
        </Link>
    );
}