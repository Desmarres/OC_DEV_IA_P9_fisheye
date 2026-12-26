"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import styles from "./Lightbox.module.css";

export default function Lightbox({ media, onClose, onPrevious, onNext }) {

    // Création de la référence
    const dialogRef = useRef(null);

    // Ouvre la modale dès que le composant est affiché
    useEffect(() => {
        const dialog = dialogRef.current;

        if (!dialog.open) {
            dialog.showModal();
        }
    }, []);

    // Navigation avec les flèches du clavier
    useEffect(() => {
        function handleKeyDown(event) {
            // Laisse les flèches au lecteur vidéo s'il a le focus
            if (event.target.tagName === "VIDEO") return;

            if (event.key === "ArrowLeft") onPrevious();
            if (event.key === "ArrowRight") onNext();
        }

        document.addEventListener("keydown", handleKeyDown);

        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [onPrevious, onNext]);

    // Fermeture de la modale
    function closeDialog() {
        dialogRef.current.close();
    }

    return (
        <dialog
            ref={dialogRef}
            className={styles.container}
            aria-label="Vue agrandie du média"
            onClose={onClose}
        >
            <button
                type="button"
                className={`${styles.button} ${styles.closeButton}`}
                onClick={closeDialog}
                aria-label="Fermer la vue agrandie"
            >
                <Image
                    src="/icons/CloseModal-primary-color.svg"
                    width={42}
                    height={42}
                    alt=""
                />
            </button>

            <button
                type="button"
                className={`${styles.button} ${styles.previousButton}`}
                onClick={onPrevious}
                aria-label="Média précédent"
            >
                <Image
                    src="/icons/ArrowLeft.svg"
                    width={48}
                    height={30}
                    alt=""
                />
            </button>

            <figure className={styles.figure}>
                <div className={styles.mediaContainer}>
                    {media.video ? (
                        <video
                            key={media.id}
                            src={`/${media.video}`}
                            className={`${styles.media} ${styles.video}`}
                            aria-label={media.title}
                            controls
                        />
                    ) : (
                        <Image
                            key={media.id}
                            src={`/${media.image}`}
                            className={styles.media}
                            alt={media.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 80vw"
                            loading="eager"
                        />
                    )}
                </div>
                <figcaption className={styles.title} aria-live="polite">
                    {media.title}
                </figcaption>
            </figure>

            <button
                type="button"
                className={`${styles.button} ${styles.nextButton}`}
                onClick={onNext}
                aria-label="Média suivant"
            >
                <Image
                    src="/icons/ArrowRight.svg"
                    width={48}
                    height={30}
                    alt=""
                />
            </button>
        </dialog>
    );
}