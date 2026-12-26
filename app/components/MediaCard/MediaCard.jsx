import Image from "next/image";
import styles from "./MediaCard.module.css";

export default function MediaCard({ image, video, title, likes, priority = false }) {
    return (
        <figure className={styles.container}>
            <div className={styles.mediaContainer}>
                {video ? (
                    <video
                        src={`/${video}#t=0.1`}
                        aria-label={title}
                        className={`${styles.media} ${styles.video}`}
                        preload="metadata"
                    />
                ) : (
                    <Image
                        src={`/${image}`}
                        alt={title}
                        className={styles.media}
                        fill
                        sizes="(max-width: 768px) 100vw, 30vw"
                        loading={priority ? "eager" : "lazy"}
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