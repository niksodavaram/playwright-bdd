import { readFileSync } from 'fs';

export function getTestData(path: string) {
  return JSON.parse(
    readFileSync(new URL(path, import.meta.url), 'utf-8')
  );
}