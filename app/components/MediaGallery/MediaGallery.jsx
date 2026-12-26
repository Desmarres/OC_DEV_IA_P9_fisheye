'use client';

import { useState } from 'react';
import MediaCard from '../MediaCard/MediaCard';
import MediaSort from '../MediaSort/MediaSort';
import styles from './MediaGallery.module.css';

export default function MediaGallery({ medias }) {

    const [sortOrder, setSortOrder] = useState('popular');

    const sortedMedias = [...medias].sort((a, b) => {

        switch (sortOrder) {
            // Trie par like
            case 'popular':
                return b.likes - a.likes;
            // Trie par apparition
            case 'date':
                return new Date(b.date) - new Date(a.date);
            // Trie par titre
            case 'title':
                return a.title.localeCompare(b.title);
            default:
                return 0;
        }
    });

    return (
        <section className={styles.container} aria-label="Galerie des photographies">
            <div className={styles.short}>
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
                        priority={index < 3}
                    />
                ))}
            </div>
        </section>
    );
}
