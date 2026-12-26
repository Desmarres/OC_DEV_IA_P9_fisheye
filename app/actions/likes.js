"use server";

import { revalidatePath } from 'next/cache.js';
import { updateNumberOfLikes } from '../lib/prisma-db.js';

export async function addLike(mediaId) {
    if (!Number.isInteger(mediaId)) {
        throw new Error("Identifiant de média invalide");
    }

    await updateNumberOfLikes(mediaId, { increment: 1 });
    revalidatePath("/photographer/[id]", "page");
}