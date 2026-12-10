// Supabase REST API insert. No SDK needed.
// Saves with the private server key from SUPABASE_SECRET_KEY (set in Netlify,
// Production only). The database no longer accepts rows from the public key,
// so there is no fallback: without the setting, the row is skipped and the
// reason is logged. Email and Drive copies of the submission are unaffected.

const SUPABASE_URL = 'https://rtulqglpbfeocbfskczu.supabase.co';

async function insertRecord(table, data) {
  const key = (process.env.SUPABASE_SECRET_KEY || '').trim();
  if (!key) {
    console.error(`Supabase insert skipped (${table}): SUPABASE_SECRET_KEY is not set`);
    return;
  }
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': key,
        'Authorization': `Bearer ${key}`,
        'Prefer': 'return=minimal',
      },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const text = await res.text();
      console.error(`Supabase insert error (${table}):`, res.status, text);
    }
  } catch (err) {
    console.error(`Supabase insert error (${table}):`, err.message);
    // Don't throw: the submission still reaches email and Drive
  }
}

module.exports = { insertRecord };
