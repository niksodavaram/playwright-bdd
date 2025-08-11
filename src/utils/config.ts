import { readFileSync } from 'fs';

// Use URL to resolve path correctly in ESM
const configData = JSON.parse(
  readFileSync(new URL('../data/config.json', import.meta.url), 'utf-8')
);

export const config = {
  baseUrl: configData.baseUrl
};