import styles from "./PhotographerDescription.module.css";

export default function PhotographerDescription({ city, country, tagline, price }) {
    return (
        <>
            <p className={styles.location}>{city}, {country}</p>
            <p className={styles.tagline}>{tagline}</p>
            <p className={styles.price}>{price}€/jour</p>
        </>
    );
}