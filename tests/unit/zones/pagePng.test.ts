import { describe, it, expect } from 'vitest';
import { nomDePagePng } from '../../../src/zones/pagePng.js';

describe('nomDePagePng', () => {
  it('reprend le nom du document et le rang de la page dans le montage', () => {
    expect(nomDePagePng('rapport.pdf', 2)).toBe('rapport-page-3.png');
    expect(nomDePagePng('Contrat signé.PDF', 0)).toBe('Contrat signé-page-1.png');
  });
});
