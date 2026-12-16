import Image from "next/image";
import styles from "./PhotographerPageCard.module.css";

export default function PhotographerPageCard({ name, portrait, city, country, tagline }) {
    return (
        <div className={styles.container}>
            <div className={styles.description}>
                <h1 className={styles.title}>
                    {name}
                </h1>
                <p className={styles.location}>{city}, {country}</p>
                <p className={styles.tagline}>{tagline}</p>
            </div>
            <button className={styles.button}>Contactez-moi</button>
            <div className={styles.imageContainer}>
                <Image
                    src={`/${portrait}`}
                    alt={`Portrait de ${name}`}
                    className={styles.portrait}
                    fill
                    sizes="200px"
                />
            </div>
        </div>
    );
}