// Custom Jest environment — rule 15-testing.
// jsdom does not implement fetch and replaces several Web APIs with its own copies. RTK Query
// (fetchBaseQuery) and MSW 3 (`msw/node`) need Node's native implementations, and they must
// come from the same realm (e.g. undici rejects a jsdom AbortSignal on `new Request()`).
// Copy them here once instead of polyfilling per test.
const { TestEnvironment: JSDOMEnvironment } = require('jest-environment-jsdom');

const NODE_GLOBALS = [
  'fetch',
  'Request',
  'Response',
  'Headers',
  'FormData',
  'Blob',
  'File',
  'AbortController',
  'AbortSignal',
  'ReadableStream',
  'WritableStream',
  'TransformStream',
  'TextEncoder',
  'TextDecoder',
  'TextEncoderStream',
  'TextDecoderStream',
  'BroadcastChannel',
  'URL',
  'URLSearchParams',
  'structuredClone',
];
// Deliberately NOT copied: `MessageChannel` / `MessagePort` — React's scheduler prefers
// MessageChannel when present, and a Node MessagePort keeps the Jest worker alive after the run
// ("Jest did not exit"). `WebSocket` stays jsdom's.

class AppJsdomEnvironment extends JSDOMEnvironment {
  constructor(...args) {
    super(...args);
    for (const name of NODE_GLOBALS) {
      if (typeof globalThis[name] !== 'undefined') {
        this.global[name] = globalThis[name];
      }
    }
  }
}

module.exports = AppJsdomEnvironment;
