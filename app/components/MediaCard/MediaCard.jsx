import Image from "next/image";
import styles from "./MediaCard.module.css";

export default function MediaCard({ image, video, title, likes, onLike, onOpen, priority = false }) {
    return (
        <figure className={styles.container}>
            <button
                type="button"
                className={styles.mediaContainer}
                onClick={onOpen}
                aria-label={`Agrandir ${title}`}
            >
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
            </button>
            <figcaption className={styles.caption}>
                <p>
                    {title}
                </p>
                <div className={styles.likes}>
                    <p>{likes}</p>
                    <button
                        type="button"
                        className={styles.likeButton}
                        onClick={onLike}
                        aria-label={`Ajouter un like à ${title}`}
                    >
                        <Image
                            src="/icons/heart.svg"
                            alt=""
                            width={18}
                            height={19}
                        />
                    </button>
                </div>
            </figcaption>
        </figure>
    );
}