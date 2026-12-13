// Ce que la page dit a la personne apres un geste : le type d'un message de la region d'etat, et les phrases que
// plusieurs gestes partagent. A part de atelier.ts pour que les gestes ranges dans leur propre module (pagePng.ts)
// les disent de la meme facon, sans dependre de l'etat de la page.

export type Message = { readonly type: 'info' | 'alerte' | 'echec'; readonly texte: string };

/** Le message quand la personne a refuse l'enregistrement que l'hote lui proposait : un choix, pas un echec. */
export const ANNULE: Message = { type: 'info', texte: 'Enregistrement annulé.' };

/** La raison lisible d'une erreur, ou une phrase generale si elle n'en porte pas. */
export const raison = (e: unknown): string => (e instanceof Error ? e.message : 'Erreur inattendue.');
