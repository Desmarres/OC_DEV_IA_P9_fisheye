import Header from '../../components/Header/Header';
import PhotographerPageCard from '../../components/PhotographerPageCard/PhotographerPageCard';
import MediaGallery from '../../components/MediaGallery/MediaGallery';
import { getAllMediasForPhotographer, getPhotographer } from '../../lib/prisma-db';
import { notFound } from 'next/navigation';
import styles from './page.module.css';

export default async function PhotographePage({ params }) {
    // Récupération de l'id dans les paramètres
    const { id } = await params;
    const photographerId = Number(id);

    // Vérification de l'identifiant
    if (!Number.isInteger(photographerId) || photographerId <= 0) {
        notFound();
    }

    // Récupération du photographe
    const photographer = await getPhotographer(photographerId);

    // Vérification de l'existence du photographe
    if (!photographer) {
        notFound();
    }

    const medias = await getAllMediasForPhotographer(photographer.id);

    return (
        <>
            <Header />
            <main className={styles.container}>
                <PhotographerPageCard
                    name={photographer.name}
                    portrait={photographer.portrait}
                    city={photographer.city}
                    country={photographer.country}
                    tagline={photographer.tagline}
                />
                <MediaGallery
                    medias={medias}
                    price={photographer.price}
                />
            </main>
        </>
    );
}