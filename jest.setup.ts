import '@testing-library/jest-dom';
import { configure } from '@testing-library/react';
import { toHaveNoViolations } from 'jest-axe';

// API mocking uses MSW (src/mocks/server.ts). Without MSW, delete the server lines
// and close the network instead:
//   globalThis.fetch = () => Promise.reject(new Error('Network access is disabled in unit tests.'));
// then seed the RTK Query cache with service.util.upsertQueryEntries (rule 15).
import { server } from './src/mocks/server';

expect.extend(toHaveNoViolations);

// Integration-style suites (store + MSW + axe) can exceed the 1 s findBy/waitFor default.
configure({ asyncUtilTimeout: 3_000 });

// MSW 3 renamed `onUnhandledRequest` to `onUnhandledFrame`; the old key is silently ignored, so
// unmocked requests would hit the real network and Jest would hang. Only `tsc` catches the old key.
beforeAll(() => server.listen({ onUnhandledFrame: 'error' }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

// Browser-only stubs; `@jest-environment node` suites (SSR code paths) have no window.
if (typeof window !== 'undefined') {
  afterEach(() => window.localStorage.clear());

  // jsdom has no IntersectionObserver. Without it next/link falls back to a timer that sets
  // state after the test (act warnings). A never-firing observer keeps prefetching inert.
  class NoopIntersectionObserver implements IntersectionObserver {
    readonly root = null;
    readonly rootMargin = '';
    readonly scrollMargin = '';
    readonly thresholds: readonly number[] = [];
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords(): IntersectionObserverEntry[] {
      return [];
    }
  }
  Object.defineProperty(window, 'IntersectionObserver', {
    writable: true,
    configurable: true,
    value: NoopIntersectionObserver,
  });

  // jsdom has no matchMedia (responsive hooks, reduced-motion checks).
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    }),
  });

  // jsdom has <dialog> but not its modal API: enough of it for ui/Dialog.
  if (typeof HTMLDialogElement.prototype.showModal !== 'function') {
    HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) {
      this.open = true;
    };
    HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) {
      if (this.open) {
        this.open = false;
        this.dispatchEvent(new Event('close'));
      }
    };
  }

  // jsdom does not lay out, so it cannot scroll.
  Element.prototype.scrollIntoView = function scrollIntoView() {};
}
