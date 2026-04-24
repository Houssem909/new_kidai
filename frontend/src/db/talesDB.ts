import { openDB } from 'idb';

const dbPromise = openDB('tales-db', 1, {
  upgrade(db) {
    db.createObjectStore('tales');
  },
});

export async function saveLatestTale(tale: any) {
  const db = await dbPromise;
  await db.put('tales', tale, 'latestTale');
}

export async function getLatestTale() {
  const db = await dbPromise;
  return db.get('tales', 'latestTale');
}
