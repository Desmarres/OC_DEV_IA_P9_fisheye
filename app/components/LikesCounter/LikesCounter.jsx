import Image from 'next/image';
import styles from './LikesCounter.module.css';

export default function LikesCounter({ totalLikes, price }) {
    return (
        <aside className={styles.container} aria-label="Total des likes et tarif">
            <p className={styles.likes}>
                {totalLikes.toLocaleString('fr-FR')}
                <Image
                    src="/icons/heart-black.svg"
                    alt="likes"
                    width={21}
                    height={24}
                />
            </p>
            <p>{price}€ / jour</p>
        </aside>
    );
}