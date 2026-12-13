// « Enregistrer en PNG » de l'apercu en grand : une page, telle qu'on la voit (rotation comprise), par l'export en
// images de la conversion (io/conversion.ts) applique a un montage d'une seule page : meme resolution, meme rendu.
// Le fichier porte le nom du document et le rang de la page dans le montage (« rapport-page-3.png »).

import type { OctetsDesSources } from '../export/assemblage.js';
import { convertir } from '../io/conversion.js';
import { telecharger } from '../io/fichiers.js';
import type { Montage } from '../model/montage.js';
import { ANNULE, raison, type Message } from './messages.js';

/** Mene un travail sous la roue d'attente (zones/atelier.ts) ; rend vrai s'il a ete arrete. */
export type Mener = (libelle: string, arretable: boolean, f: (signal: AbortSignal) => Promise<void>) => Promise<boolean>;

/** Le nom du fichier PNG d'une page : « <document>-page-<rang>.png ». */
export const nomDePagePng = (nomDocument: string, position: number): string =>
  nomDocument.replace(/\.pdf$/i, '') + '-page-' + (position + 1) + '.png';

/** Enregistre la page `id` du montage en PNG ; `dire` recoit ce que la region d'etat doit annoncer. */
export async function enregistrerPagePng(m: Montage, id: string, nomDocument: string, octets: OctetsDesSources,
  mener: Mener, dire: (message: Message) => void): Promise<void> {
  const position = m.pages.findIndex(p => p.id === id);
  const page = m.pages[position];
  if (page === undefined) return;
  const nom = nomDePagePng(nomDocument, position);
  try {
    await mener('Image de la page ' + (position + 1) + '…', false, async signal => {
      const converti = await convertir({ ...m, pages: [page] }, octets, 'images', null, () => undefined, signal);
      const remise = await telecharger(converti.octets, nom, 'image/png');
      dire(remise === 'refuse' ? ANNULE : { type: 'info', texte: '« ' + nom + ' » enregistré.' });
    });
  } catch (e) {
    dire({ type: 'echec', texte: 'L’image n’a pas pu être faite : ' + raison(e) });
  }
}
