import { TextEncoder, TextDecoder } from 'util';
// src/setupTests.js ✅
import '@testing-library/jest-dom';


global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;
