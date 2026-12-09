// Supabase REST API insert. No SDK needed.
// Uses the private server key from SUPABASE_SECRET_KEY when it is set.
// Until that setting exists it falls back to the public key, which only
// works while the database still has its public insert rules.

const SUPABASE_URL = 'https://rtulqglpbfeocbfskczu.supabase.co';
// Public key, fallback only. Safe to include in code.
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ0dWxxZ2xwYmZlb2NiZnNrY3p1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM3NTc5NTMsImV4cCI6MjA4OTMzMzk1M30.hxsRpMc0pblgO2V_0KmXAOlj82ofY02l7qcDGASQRLI';

function serverKey() {
  const key = (process.env.SUPABASE_SECRET_KEY || '').trim();
  return key || SUPABASE_ANON_KEY;
}

async function insertRecord(table, data) {
  const key = serverKey();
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
    // Don't throw — Google Sheets is still the primary store during migration
  }
}

module.exports = { insertRecord };
