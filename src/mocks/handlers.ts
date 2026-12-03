import type { HttpHandler } from 'msw';

// Handlers match the FULL host the app calls (domainUrl('<domain>') from the URL matrix, or
// NEXT_PUBLIC_API_URL), so a wrong host fails loudly (onUnhandledFrame: 'error').
// One array per backend service in its own file; fixtures in ./fixtures, typed with @/types,
// camelCase, wrapped in the API envelope, never real personal data.
//
// // src/mocks/apiHandlers.ts
// import { http, HttpResponse } from 'msw';
// import { domainUrl } from '@/constants/apiConstants';
//
// const api = domainUrl('api');
// export const apiHandlers = [
//   http.get(`${api}/v1/items`, () =>
//     HttpResponse.json({ success: true, result: itemsFixture, code: 200 })),
//   http.post(`${api}/v1/items`, () =>
//     HttpResponse.json({ success: false, code: 422, error: 'Validation failed',
//       errors: { name: ['validation.required'] } }, { status: 422 })),
// ];

export const handlers: HttpHandler[] = [
  // ...apiHandlers,
];
