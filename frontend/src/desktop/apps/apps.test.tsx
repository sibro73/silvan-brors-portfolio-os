import type { ComponentType } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { APPS } from '../apps.registry';
import { About } from './about/About';
import { Finder } from './finder/Finder';
import { IpaAssistent } from './ipa-assistent/IpaAssistent';
import { Lebenslauf } from './lebenslauf/Lebenslauf';
import { Mail } from './mail/Mail';
import { Outski } from './outski/Outski';
import { RiggedToRiches } from './rigged-to-riches/RiggedToRiches';
import { ShopOutreach } from './shop-outreach/ShopOutreach';
import { Wetter } from './wetter/Wetter';

const noop = { openApp: () => {}, closeSelf: () => {} };

describe('apps', () => {
  it('every app has a window component', () => {
    expect(APPS.every((a) => typeof a.component === 'function')).toBe(true);
  });

  it('About shows greeting and highlights', () => {
    render(<About />);
    expect(screen.getByRole('heading', { name: 'Hallo, ich bin Silvan.' })).toBeInTheDocument();
    expect(screen.getByText('Java').tagName).toBe('MARK');
  });

  it('Finder lists the projects and opens them', async () => {
    const openApp = vi.fn();
    render(<Finder {...noop} openApp={openApp} />);
    const labels = screen.getAllByRole('button').map((b) => b.textContent);
    expect(labels).toEqual([
      'Rigged to Riches',
      'Outski',
      'Mega Mart Idle',
      'IPA-Assistent',
      'brorsdigital',
      'Wetterstation (BMA)',
    ]);
    await userEvent.click(screen.getByRole('button', { name: 'Outski' }));
    expect(openApp).toHaveBeenCalledWith('outski');
  });

  it('Rigged to Riches keeps the live placeholder', () => {
    render(<RiggedToRiches />);
    expect(screen.getByText('Wishlists: [live]')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Auf die Wunschliste' })).toBeInTheDocument();
  });

  it('Outski loads the game right away, at the top of the window', () => {
    const { container } = render(<Outski />);
    const frame = screen.getByTitle('Outski, das Spiel');
    expect(frame).toHaveAttribute('src', 'https://outski.ch');
    expect(container.querySelector('iframe')).toBe(frame);
    expect(screen.getByRole('status')).toHaveTextContent('Outski lädt …');
    expect(screen.getByRole('button', { name: 'Vollbild' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /In neuem Tab öffnen/ })).toHaveAttribute(
      'href',
      'https://outski.ch',
    );
  });

  it('Rigged to Riches shows the Steam image instead of the trailer and a gallery', async () => {
    render(<RiggedToRiches />);
    expect(screen.getByRole('img', { name: /Logo vor dem Casino Blanc/ })).toHaveAttribute(
      'src',
      '/media/projects/rtr/trailer-poster.webp',
    );
    expect(screen.getByText('Trailer folgt')).toBeInTheDocument();
    const gallery = screen.getByRole('region', { name: 'Bilder aus dem Projekt' });
    expect(within(gallery).getAllByRole('img')).toHaveLength(6);
    expect(gallery).toHaveTextContent('1 / 6');
    expect(within(gallery).getByRole('button', { name: 'Vorheriges Bild' })).toBeDisabled();
    await userEvent.click(within(gallery).getByRole('button', { name: 'Nächstes Bild' }));
    expect(gallery).toHaveTextContent('2 / 6');
    expect(screen.getByRole('region', { name: 'Über das Projekt' })).not.toHaveTextContent(
      'Brücke',
    );
  });

  it('IPA-Assistent answers an example question with its source', async () => {
    render(<IpaAssistent />);
    expect(screen.queryByText(/Quelle:/)).toBeNull();
    await userEvent.click(screen.getByRole('button', { name: 'Image oder Container?' }));
    expect(screen.getByText(/unveränderliche Vorlage/)).toBeInTheDocument();
    expect(screen.getByText('Beispielantwort · Quelle: notizen/docker.md')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Image oder Container?' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('Mail sends to the real address', () => {
    render(<Mail />);
    expect(screen.getByRole('link', { name: 'Senden' })).toHaveAttribute(
      'href',
      'mailto:silvan.brors@icloud.com?subject=Hallo%20Silvan',
    );
  });

  it('Lebenslauf shows the preview and downloads the PDF', () => {
    render(<Lebenslauf />);
    expect(screen.getByRole('img', { name: /Vorschau des Lebenslaufs/ })).toHaveAttribute(
      'src',
      '/media/lebenslauf.webp',
    );
    const link = screen.getByRole('link', { name: 'PDF herunterladen' });
    expect(link).toHaveAttribute('href', '/media/lebenslauf.pdf');
    expect(link).toHaveAttribute('download');
  });

  it('every project window explains the project and links public code', () => {
    const cases: [ComponentType, string, string | null][] = [
      [RiggedToRiches, 'Der Code des Spiels ist privat.', null],
      [Outski, 'Der Code ist privat.', null],
      [ShopOutreach, '', 'https://github.com/sibro73/shop-outreach'],
      [Wetter, 'Fotos folgen.', null],
    ];
    for (const [App, note, repo] of cases) {
      const { unmount } = render(<App />);
      const info = screen.getByRole('region', { name: 'Über das Projekt' });
      if (repo)
        expect(within(info).getByRole('link', { name: /GitHub/ })).toHaveAttribute('href', repo);
      else expect(info).toHaveTextContent(note);
      unmount();
    }
  });

  it('brorsdigital shows the current preview email in an iPhone frame', () => {
    const { container } = render(<ShopOutreach />);
    const mail = screen.getByRole('figure', { name: 'Eine Website-Vorschau für [Shop]' });
    expect(container.querySelector('.omail__phone')).not.toBeNull();
    const preview = within(mail).getByRole('link', { name: 'Vorschau: neue Website ansehen →' });
    expect(preview).toHaveAttribute('href', 'https://brorsdigital.ch/beispiel/');
    expect(preview).toHaveAttribute('target', '_blank');
    const check = within(mail).getByRole('link', { name: 'Auswertung: heutige Website ansehen →' });
    expect(check).toHaveAttribute('href', 'https://brorsdigital.ch/analyse/brorsdigital.ch');
    expect(check).toHaveAttribute('target', '_blank');
    expect(mail).toHaveTextContent('ab CHF 890');
    expect(mail).toHaveTextContent('«PageSpeed mobil: 35 / 100»');
    expect(within(mail).getByRole('img', { name: 'bd.' })).toBeInTheDocument();
    expect(mail).toHaveTextContent('brorsdigital.ch');
  });

  it('brorsdigital shows the stamp card first, with the flow animation and website links', () => {
    render(<ShopOutreach />);
    const stamp = screen.getByRole('region', {
      name: 'Die Stempelkarte, die nicht verloren geht',
    });
    expect(within(stamp).getByRole('img', { name: /Ablauf: Der Gast scannt/ })).toBeInTheDocument();
    expect(
      within(stamp)
        .getAllByRole('listitem')
        .map((li) => li.textContent),
    ).toContain('4Prämie abholen');
    expect(
      within(stamp).getByRole('link', { name: 'Zur Stempelkarte auf brorsdigital.ch ↗' }),
    ).toHaveAttribute('href', 'https://brorsdigital.ch/stempelkarte/');
    expect(within(stamp).getByRole('link', { name: 'Demo ansehen ↗' })).toHaveAttribute(
      'href',
      'https://brorsdigital.ch/stempelkarte/demo/',
    );
    expect(stamp).toHaveTextContent('CHF 49 pro Monat');

    const web = screen.getByRole('region', {
      name: 'Websites mit PageSpeed messen und schnell machen',
    });
    expect(stamp.compareDocumentPosition(web) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(web).toHaveTextContent('Optimierung ab CHF 290');
    expect(
      within(web).getByRole('link', { name: 'Zu den Websites auf brorsdigital.ch ↗' }),
    ).toHaveAttribute('href', 'https://brorsdigital.ch/websites');
    expect(within(web).getByRole('figure', { name: /Eine Website-Vorschau/ })).toBeInTheDocument();
  });

  it('the stamp card flow shows the final frame without animation support and replays on demand', async () => {
    render(<ShopOutreach />);
    const figure = screen.getByRole('img', { name: /Ablauf: Der Gast scannt/ }).closest('figure')!;
    expect(figure).not.toHaveClass('play');
    await userEvent.click(screen.getByRole('button', { name: 'Ablauf abspielen' }));
    expect(
      screen.getByRole('img', { name: /Ablauf: Der Gast scannt/ }).closest('figure'),
    ).toHaveClass('flow', 'play');
  });

  it('brorsdigital links to its website', () => {
    render(<ShopOutreach />);
    const info = screen.getByRole('region', { name: 'Über das Projekt' });
    expect(within(info).getByRole('link', { name: /Website/ })).toHaveAttribute(
      'href',
      'https://brorsdigital.ch',
    );
  });

  it('Lebenslauf opens a zoomable large view and closes with Escape', async () => {
    render(<Lebenslauf />);
    await userEvent.click(screen.getByRole('button', { name: 'Lebenslauf vergrössern' }));
    const viewer = screen.getByRole('dialog', { name: 'Lebenslauf gross ansehen' });
    expect(within(viewer).getByRole('img')).toHaveAttribute('src', '/media/lebenslauf-gross.webp');
    expect(viewer).toHaveTextContent('100 %');
    expect(within(viewer).getByRole('button', { name: 'Verkleinern' })).toBeDisabled();

    await userEvent.click(within(viewer).getByRole('button', { name: 'Vergrössern' }));
    expect(viewer).toHaveTextContent('150 %');
    // Antippen des Bildes: gezoomt → ganze Seite, ganze Seite → 200 %
    await userEvent.click(within(viewer).getByRole('img'));
    expect(viewer).toHaveTextContent('100 %');
    await userEvent.click(within(viewer).getByRole('img'));
    expect(viewer).toHaveTextContent('200 %');

    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('project windows show the real project image', () => {
    render(<ShopOutreach />);
    const info = screen.getByRole('region', { name: 'Über das Projekt' });
    expect(within(info).getByRole('img', { name: /README von shop-outreach/ })).toHaveAttribute(
      'src',
      '/media/projects/shop-outreach.webp',
    );
  });
});
