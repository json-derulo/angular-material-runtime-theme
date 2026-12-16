import { DOCUMENT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { AngularMaterialRuntimeTheme } from './theme-service';

describe('AngularMaterialRuntimeTheme', () => {
  let service: AngularMaterialRuntimeTheme;

  let root: HTMLElement;

  beforeEach(() => {
    const themeDocument = document.implementation.createHTMLDocument();
    root = themeDocument.documentElement;
    TestBed.configureTestingModule({
      providers: [{ provide: DOCUMENT, useValue: themeDocument }],
    });
    service = TestBed.inject(AngularMaterialRuntimeTheme);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should set Material system tokens on the document element', () => {
    service.setTheme({ primary: '#6750A4' });

    const primary = root.style.getPropertyValue('--mat-sys-primary');
    expect(primary).toBe('light-dark(#6750a4, #cfbcff)');
    expect(root.style.getPropertyValue('--mat-sys-on-primary')).toBe(
      'light-dark(#ffffff, #381e72)',
    );
  });

  it('should set primary, surface, and outline tokens', () => {
    service.setTheme({ primary: '#006874' });

    const tokenNames = [
      '--mat-sys-primary',
      '--mat-sys-on-primary',
      '--mat-sys-surface',
      '--mat-sys-on-surface',
      '--mat-sys-outline',
      '--mat-sys-outline-variant',
    ];

    for (const name of tokenNames) {
      const value = root.style.getPropertyValue(name);
      expect(value, name).toMatch(/^light-dark\(.+, .+\)$/);
    }
  });

  it('updates existing tokens for a different seed and restores them for the original seed', () => {
    const primary = () => root.style.getPropertyValue('--mat-sys-primary');
    service.setTheme({ primary: '#6750A4' });
    const original = primary();

    service.setTheme({ primary: '#984061' });
    expect(primary()).not.toBe(original);

    service.setTheme({ primary: '#6750A4' });
    expect(primary()).toBe(original);
  });

  it('scopes a theme to the supplied element and preserves unrelated styles', () => {
    const element = root.ownerDocument.createElement('section');
    element.style.setProperty('--brand', 'purple');
    service.setTheme({ primary: '#6750A4', element });

    expect(element.style.getPropertyValue('--mat-sys-primary')).toBe(
      'light-dark(#6750a4, #cfbcff)',
    );
    expect(element.style.getPropertyValue('--brand')).toBe('purple');
    expect(root.style.getPropertyValue('--mat-sys-primary')).toBe('');
  });

  it('leaves the previous theme intact when the hex length is invalid', () => {
    service.setTheme({ primary: '#6750A4' });
    const previous = root.style.cssText;
    expect(() => service.setTheme({ primary: '#12' })).toThrow();
    expect(root.style.cssText).toBe(previous);
  });

  it.each(['#000000', '#ffffff', '#808080'])(
    'generates valid light and dark colors for %s',
    (primary) => {
      service.setTheme({ primary });
      expect(root.style.getPropertyValue('--mat-sys-primary')).toMatch(
        /^light-dark\(#[a-f0-9]{6}, #[a-f0-9]{6}\)$/,
      );
    },
  );
});
