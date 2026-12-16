import { db } from './database';

describe('FuelDB after the browser force-closes the connection', () => {
  beforeAll(() => {
    Object.assign(globalThis, {
      chrome: { runtime: { sendMessage: jest.fn() } },
    });
  });

  it('reopens instead of reusing the closed connection', async () => {
    await db.open();
    await db.accounts.toArray();

    const idbdb = db.backendDB();
    idbdb.close();
    idbdb.onclose?.(new Event('close'));
    await new Promise((resolve) => setTimeout(resolve, 50));

    await expect(db.accounts.toArray()).resolves.toEqual([]);
  });
});
