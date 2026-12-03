import { setupServer } from 'msw/node';

import { handlers } from './handlers';

/** Node-side MSW server for Jest (jest.setup.ts starts/stops it). E2E never uses MSW. */
export const server = setupServer(...handlers);
