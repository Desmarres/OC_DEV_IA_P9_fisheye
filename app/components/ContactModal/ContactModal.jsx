"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import styles from "./ContactModal.module.css";

export default function ContactModal({ onClose, name }) {

    // Création de la référence
    const dialogRef = useRef(null);

    // Ouvre la modale dès que le composant est affiché
    useEffect(() => {
        const dialog = dialogRef.current;

        if (!dialog.open) {
            dialog.showModal();
        }
    }, []);

    // Fermeture de la modale
    function closeDialog() {
        dialogRef.current.close();
    }

    // Gestion de l'envoi du formulaire
    function handleSubmit(event) {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);
        console.log(Object.fromEntries(formData));

        closeDialog();
    }

    return (
        <dialog
            ref={dialogRef}
            className={styles.container}
            aria-labelledby="contact-modal-title"
            onClose={onClose}
        >
            <header className={styles.header}>
                <h1 id="contact-modal-title" className={styles.title}>
                    Contactez-moi<br />{name}
                </h1>
                <button
                    type="button"
                    className={styles.closeButton}
                    onClick={closeDialog}
                    aria-label="Fermer le formulaire de contact"
                >
                    <Image
                        src="/icons/CloseModal.svg"
                        width={42}
                        height={42}
                        alt=""
                    />
                </button>
            </header>

            <form className={styles.form} onSubmit={handleSubmit}>
                <label htmlFor="firstName">Prénom</label>
                <input id="firstName" name="firstName" type="text" autoComplete="given-name" required />

                <label htmlFor="lastName">Nom</label>
                <input id="lastName" name="lastName" type="text" autoComplete="family-name" required />

                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" autoComplete="email" required />

                <label htmlFor="message">Votre message</label>
                <textarea id="message" name="message" required />

                <button type="submit" className={styles.submitButton}>
                    Envoyer
                </button>
            </form>
        </dialog>
    );
}