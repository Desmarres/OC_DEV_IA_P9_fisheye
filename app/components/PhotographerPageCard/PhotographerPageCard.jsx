"use client";

import Image from "next/image";
import styles from "./PhotographerPageCard.module.css";
import { useState } from "react";
import ContactModal from "../ContactModal/ContactModal";

export default function PhotographerPageCard({ name, portrait, city, country, tagline }) {
    // Contrôle l'ouverture de la modale
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className={styles.container}>
            <div className={styles.description}>
                <h1 className={styles.title}>
                    {name}
                </h1>
                <p className={styles.location}>{city}, {country}</p>
                <p className={styles.tagline}>{tagline}</p>
            </div>
            <button
                className={styles.button}
                onClick={() => setIsOpen(true)}
            >
                Contactez-moi
            </button>

            {isOpen && (
                <ContactModal
                    onClose={() => setIsOpen(false)}
                    name={name}
                />
            )}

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