import { openDB } from 'idb';
import type { PipelineResponse } from '../types/pipeline';

const DB_NAME = 'story-app-db';
const STORE_NAME = 'latest-comic';
const KEY = 'comic';

const dbPromise = openDB(DB_NAME, 2, {
  upgrade(db) {
    if (!db.objectStoreNames.contains(STORE_NAME)) {
      db.createObjectStore(STORE_NAME);
    }
  },
});

/* ── Save latest comic ── */
export async function saveLatestComic(data: PipelineResponse) {
  const db = await dbPromise;
  await db.put(STORE_NAME, data, KEY);
}

/* ── Get latest comic ── */
export async function getLatestComic(): Promise<PipelineResponse | null> {
  const db = await dbPromise;
  const result = await db.get(STORE_NAME, KEY);
  return result || null;
}

/* ── Optional: clear comic manually if needed ── */
export async function clearLatestComic() {
  const db = await dbPromise;
  await db.delete(STORE_NAME, KEY);
}
