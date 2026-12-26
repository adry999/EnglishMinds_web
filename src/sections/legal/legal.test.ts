import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import { COOKIE_INVENTORY } from '@features/consent';
import { findTodoMarkers } from '@shared/content/find-todo-markers';
import { site } from '@shared/content/site';
import LegalDocument from './LegalDocument.astro';

type Entry = Parameters<typeof LegalDocument>[0]['entry'];

const entryWithoutRenderedBody = {
  id: 'cookies',
  collection: 'legal',
  data: { title: 'Politica de test', description: 'Descriere.', updatedAt: new Date('2026-10-12') },
} as unknown as Entry;

async function render(props: { showCookies?: boolean; showPolicyVersion?: boolean; showOfferTerms?: boolean }) {
  const container = await AstroContainer.create();
  return container.renderToString(LegalDocument, { props: { entry: entryWithoutRenderedBody, ...props } });
}

describe('LegalDocument', () => {
  it('shows the operator block and the update date', async () => {
    const html = await render({});
    expect(html).toContain('<h1>Politica de test</h1>');
    expect(html).toContain(site.company.legalName);
    expect(html).toContain(site.company.cui);
    expect(html).toContain(site.company.registeredOffice);
    expect(html).toContain('Nr. Reg. Com.');
    expect(html).toContain(site.company.registrationNumber);
    expect(html).toContain(`<a href="mailto:${site.contact.email}">${site.contact.email}</a>`);
    expect(html).toContain(`href="tel:${site.contact.phoneE164}"`);
    expect(html).toContain(`${site.contact.street}, ${site.contact.city}`);
    expect(html).toContain('<time datetime="2026-10-12');
    expect(html).toContain('12 octombrie 2026');
  });

  it('shows the draft note only until the legal review date is filled in', async () => {
    const awaitingReview = findTodoMarkers(site.legal).length > 0;
    expect((await render({})).includes('class="legal__draft" role="note"')).toBe(awaitingReview);
  });

  it('with showCookies lists every cookie from the inventory', async () => {
    const html = await render({ showCookies: true });
    expect(html).toContain('<table');
    expect(html).toContain('Cookie-urile folosite');
    expect(html).toContain('<div class="legal__table-wrap" tabindex="0" role="region" aria-labelledby="tabel-cookies-titlu"');
    expect(html).toContain('<caption id="tabel-cookies-titlu"');
    for (const cookie of COOKIE_INVENTORY) expect(html).toContain(cookie.names);
  });

  it('shows the offer conditions only when asked to', async () => {
    expect(await render({})).not.toContain('id="oferte"');
    const html = await render({ showOfferTerms: true });
    expect(html).toContain('id="oferte"');
    expect(html).toContain(site.offer.terms.validUntil);
  });

  it('without showCookies renders no table', async () => {
    expect(await render({})).not.toContain('<table');
  });
});
