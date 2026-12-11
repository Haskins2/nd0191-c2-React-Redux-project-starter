import '@testing-library/jest-dom';
import { TextEncoder, TextDecoder } from 'node:util';

// React Router uses TextEncoder, which jsdom does not provide.
Object.assign(globalThis, { TextEncoder, TextDecoder });
