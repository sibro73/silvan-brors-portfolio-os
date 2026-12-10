import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import DesktopView from './DesktopView';

const advance = (ms: number) =>
  act(() => {
    vi.advanceTimersByTime(ms);
  });

describe('desktop view', () => {
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  const user = () => userEvent.setup({ advanceTimers: vi.advanceTimersByTime });

  it('starts with the terminal in front (focused) and the welcome window behind it', () => {
    render(<DesktopView />);
    const welcome = screen.getByRole('region', { name: 'Willkommen' });
    const terminal = screen.getByRole('region', { name: 'silvan — zsh — 80×24' });
    expect(Number(terminal.style.zIndex)).toBeGreaterThan(Number(welcome.style.zIndex));
    expect(welcome).toHaveStyle({ animationDelay: '300ms' });
    expect(screen.getByTestId('active-app')).toHaveTextContent('Terminal');
    expect(within(terminal).getByRole('textbox')).toHaveFocus();
    // Dock: Punkt «geöffnet» bei beiden
    expect(
      screen.getByRole('button', { name: 'Willkommen öffnen (geöffnet)' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Terminal öffnen (geöffnet)' })).toBeInTheDocument();
    // Finder und Über mich sind zu, aber über die Schreibtisch-Icons erreichbar
    expect(screen.queryByRole('region', { name: 'Projekte' })).toBeNull();
    expect(screen.queryByRole('region', { name: 'Über mich.txt' })).toBeNull();
    expect(screen.getByRole('button', { name: 'Über mich.txt' })).toBeInTheDocument();
  });

  it('loads the start layout again after a reload, even if windows were moved', () => {
    const { unmount } = render(<DesktopView />);
    const welcome = screen.getByRole('region', { name: 'Willkommen' });
    const before = welcome.style.cssText;
    const bar = within(welcome).getByTestId('titlebar');
    fireEvent.pointerDown(bar, { pointerId: 1, button: 0, clientX: 100, clientY: 100 });
    fireEvent.pointerMove(bar, { pointerId: 1, clientX: 160, clientY: 140 });
    fireEvent.pointerUp(bar, { pointerId: 1 });
    expect(welcome.style.cssText).not.toBe(before);
    unmount();
    render(<DesktopView />);
    expect(screen.getByRole('region', { name: 'Willkommen' }).style.cssText).toBe(before);
  });

  it('opens apps from the dock and shows their name in the menu bar', async () => {
    render(<DesktopView />);
    await user().click(screen.getByRole('button', { name: 'IPA-Assistent öffnen' }));
    expect(screen.getByRole('region', { name: 'IPA-Assistent' })).toBeInTheDocument();
    expect(screen.getByTestId('active-app')).toHaveTextContent('IPA-Assistent');
    expect(
      screen.getByRole('button', { name: 'IPA-Assistent öffnen (geöffnet)' }),
    ).toBeInTheDocument();
  });

  it('minimize hides a window, the dock brings it back', async () => {
    render(<DesktopView />);
    const term = screen.getByRole('region', { name: 'silvan — zsh — 80×24' });
    await user().click(within(term).getByRole('button', { name: 'Fenster minimieren' }));
    expect(screen.queryByRole('region', { name: 'silvan — zsh — 80×24' })).toBeNull();
    await user().click(screen.getByRole('button', { name: 'Terminal öffnen (geöffnet)' }));
    expect(screen.getByRole('region', { name: 'silvan — zsh — 80×24' })).toBeInTheDocument();
    expect(screen.getByTestId('active-app')).toHaveTextContent('Terminal');
  });

  it('the terminal can open apps', async () => {
    render(<DesktopView />);
    const u = user();
    await u.type(screen.getByLabelText('Befehl eingeben'), 'open lebenslauf{Enter}');
    advance(200);
    expect(screen.getByRole('region', { name: 'Lebenslauf.pdf' })).toBeInTheDocument();
    expect(screen.getByTestId('active-app')).toHaveTextContent('Vorschau');
  });

  it('the dock opens Outski with the playable preview', async () => {
    render(<DesktopView />);
    const dock = screen.getByRole('navigation', { name: 'Dock' });
    await user().click(within(dock).getByRole('button', { name: 'Outski öffnen' }));
    const win = screen.getByRole('region', { name: 'Outski' });
    expect(within(win).getByTitle('Outski, das Spiel')).toHaveAttribute('src', 'https://outski.ch');
  });

  it('opens the app from the address in front, e.g. /outski', () => {
    window.history.replaceState(null, '', '/outski');
    render(<DesktopView />);
    const outski = screen.getByRole('region', { name: 'Outski' });
    const terminal = screen.getByRole('region', { name: 'silvan — zsh — 80×24' });
    expect(Number(outski.style.zIndex)).toBeGreaterThan(Number(terminal.style.zIndex));
    expect(screen.getByTestId('active-app')).toHaveTextContent('Outski');
    expect(window.location.pathname).toBe('/outski');
    expect(document.title).toBe('Outski – Silvan Brors');
    window.history.replaceState(null, '', '/');
  });

  it('the address follows the app in front', async () => {
    window.history.replaceState(null, '', '/');
    render(<DesktopView />);
    expect(window.location.pathname).toBe('/');
    const dock = screen.getByRole('navigation', { name: 'Dock' });
    await user().click(within(dock).getByRole('button', { name: 'Mail öffnen' }));
    expect(window.location.pathname).toBe('/kontakt');
    window.history.replaceState(null, '', '/');
  });
});
