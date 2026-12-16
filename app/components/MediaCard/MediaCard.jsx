import Image from "next/image";
import styles from "./MediaCard.module.css";

export default function MediaCard({ image, video, title, likes }) {
    return (
        <figure className={styles.container}>
            <div className={styles.mediaContainer}>
                {video ? (
                    <video
                        src={`/${video}`}
                        controls
                        className={`${styles.media} ${styles.video}`}
                    />
                ) : (
                    <Image
                        src={`/${image}`}
                        alt={title}
                        className={styles.media}
                        fill
                        sizes="(max-width: 768px) 100vw, 30vw"
                        priority
                    />
                )}
            </div>
            <figcaption className={styles.caption}>
                <p>
                    {title}
                </p>
                <div className={styles.likes}>
                    <p>{likes}</p>
                    <Image
                        src="/icons/heart.svg"
                        alt=""
                        width={18}
                        height={19}
                    />
                </div>
            </figcaption>
        </figure>
    );
}