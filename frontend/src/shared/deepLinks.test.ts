import { describe, expect, it } from 'vitest';

import { APP_BY_ID } from '../desktop/apps.registry';
import { MOBILE_APPS } from '../mobile/mobileApps';
import {
  DEEP_LINKS,
  desktopAppFromPath,
  linkForPath,
  mobileAppFromPath,
  pathForDesktopApp,
  pathForMobileApp,
} from './deepLinks';

describe('deep links', () => {
  it('finds the app for a path, aliases, trailing slash and capitals included', () => {
    expect(desktopAppFromPath('/outski')).toBe('outski');
    expect(desktopAppFromPath('/Outski/')).toBe('outski');
    expect(desktopAppFromPath('/rtr')).toBe('rtr');
    expect(mobileAppFromPath('/ueber-mich')).toBe('notes');
    expect(mobileAppFromPath('/projekte')).toBeNull();
    expect(linkForPath('/')).toBeUndefined();
    expect(linkForPath('/klassisch')).toBeUndefined();
    expect(linkForPath('/%E0%A4%A')).toBeUndefined();
  });

  it('gives each app one canonical path, home for apps without one', () => {
    expect(pathForDesktopApp('shop')).toBe('/brorsdigital');
    expect(linkForPath('/shop-outreach')?.desktop).toBe('shop');
    expect(pathForDesktopApp('terminal')).toBe('/');
    expect(pathForDesktopApp(null)).toBe('/');
    expect(pathForMobileApp('cv')).toBe('/lebenslauf');
    expect(pathForDesktopApp('megamart')).toBe('/mega-mart-idle');
    expect(mobileAppFromPath('/megamart')).toBe('megamart');
    expect(pathForMobileApp('welcome')).toBe('/');
  });

  it('only points at apps that exist, and no path is used twice', () => {
    const keys = DEEP_LINKS.flatMap((l) => [l.slug, ...l.aliases]);
    expect(new Set(keys).size).toBe(keys.length);
    for (const l of DEEP_LINKS) {
      expect(APP_BY_ID[l.desktop]).toBeDefined();
      if (l.mobile) expect(MOBILE_APPS[l.mobile]).toBeDefined();
    }
  });
});
