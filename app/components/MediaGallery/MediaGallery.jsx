'use client';

import { useState } from 'react';
import MediaCard from '../MediaCard/MediaCard';
import MediaSort from '../MediaSort/MediaSort';
import styles from './MediaGallery.module.css';
import LikesCounter from '../LikesCounter/LikesCounter';
import { addLike } from '../../actions/likes';

export default function MediaGallery({ medias, price }) {

    const [sortOrder, setSortOrder] = useState('popular');
    const [mediaList, setMediaList] = useState(medias);

    // Calculer le total des likes des médias
    const totalLikes = mediaList.reduce((sum, media) => sum + media.likes, 0);

    // Modifier le rendu des likes du media 
    const changeLikes = (mediaId, nbLikes) => {
        setMediaList((current) =>
            current.map((media) =>
                media.id === mediaId
                    ? { ...media, likes: media.likes + nbLikes }
                    : media
            )
        );
    };

    // incrémentation des likes d'un média
    const handleLike = async (mediaId) => {

        // Modification immédiate du rendu
        changeLikes(mediaId, 1);

        // Modification en base de donnée
        try {
            await addLike(mediaId);
        } catch (error) {
            console.error(error);
            changeLikes(mediaId, -1);
        }
    };

    // Trier les médias
    const sortedMedias = [...mediaList].sort((a, b) => {

        switch (sortOrder) {
            // Tri par like
            case 'popular':
                return b.likes - a.likes;
            // Tri par apparition
            case 'date':
                return new Date(b.date) - new Date(a.date);
            // Tri par titre
            case 'title':
                return a.title.localeCompare(b.title);
            default:
                return 0;
        }
    });

    return (
        <section className={styles.container} aria-label="Galerie des photographies">
            <div className={styles.sort}>
                <p className={styles.label}>Trier par</p>
                <MediaSort
                    onSortChange={setSortOrder}
                    sortOrder={sortOrder}
                />
            </div>
            <div className={styles.gallery}>
                {sortedMedias.map((media, index) => (
                    <MediaCard
                        key={media.id}
                        image={media.image}
                        video={media.video}
                        title={media.title}
                        likes={media.likes}
                        onLike={() => handleLike(media.id)}
                        priority={index < 3}
                    />
                ))}
            </div>
            <LikesCounter
                totalLikes={totalLikes}
                price={price}
            />
        </section>
    );
}
