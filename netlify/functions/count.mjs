import { getStore } from '@netlify/blobs';

export default async () => {
  let count = 0;
  try {
    const store = getStore({ name: 'portfolio', consistency: 'strong' });
    count = Number(await store.get('email-count')) || 0;
  } catch (err) {
    console.error('Count error:', err.message);
  }
  return new Response(JSON.stringify({ count }), {
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
};