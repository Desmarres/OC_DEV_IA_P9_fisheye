import Header from '../../components/Header/Header';
import PhotographerPageCard from '../../components/PhotographerPageCard/PhotographerPageCard';
import MediaGallery from '../../components/MediaGallery/MediaGallery';
import { getAllMediasForPhotographer, getPhotographer } from '../../lib/prisma-db';
import { notFound } from 'next/navigation';

export default async function PhotographePage({ params }) {

    // récupération dans l'id dans les paramètres
    const { id } = await params;
    const photographerId = Number(id);

    // Vérification de l'identifiant
    if (!Number.isInteger(photographerId) || photographerId <= 0) {
        notFound();
    }

    // récupération du photographe
    const photographer = await getPhotographer(photographerId);

    // Vérification de l'existence du photographe
    if (!photographer) {
        notFound();
    }

    const medias = await getAllMediasForPhotographer(photographer.id);

    return (
        <>
            <Header />
            <main>
                <PhotographerPageCard
                    name={photographer.name}
                    portrait={photographer.portrait}
                    city={photographer.city}
                    country={photographer.country}
                    tagline={photographer.tagline}
                />
                <MediaGallery medias={medias} />
            </main>
        </>
    );
}
