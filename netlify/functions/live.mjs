// Live visitor count for Santap.
// Each open tab POSTs a random tab ID about every 30 seconds. We store one tiny
// blob per tab per minute ("<minute>/<id>") and count the unique IDs seen in the
// current and previous minute. Nothing else is stored, and old minutes are deleted.
import { getStore } from "@netlify/blobs";

const MIN = 60_000;
const ID = /^[a-z0-9]{8,32}$/;

export default async (req) => {
  const store = getStore({ name: "live", consistency: "strong" });
  const now = Math.floor(Date.now() / MIN);

  if (req.method === "POST") {
    let id = "";
    try { id = String((await req.json()).id || ""); } catch {}
    if (!ID.test(id)) return json({ error: "bad id" }, 400);
    await store.set(`${now}/${id}`, "");
    if (Math.random() < 0.1) await cleanup(store, now);
  } else if (req.method !== "GET") {
    return json({ error: "method" }, 405);
  }

  const ids = new Set();
  for (const m of [now, now - 1]) {
    const { blobs } = await store.list({ prefix: `${m}/` });
    for (const b of blobs) ids.add(b.key.slice(b.key.indexOf("/") + 1));
  }
  return json({ n: ids.size });
};

async function cleanup(store, now) {
  const { blobs } = await store.list();
  const old = blobs.filter((b) => Number(b.key.split("/")[0]) < now - 1);
  await Promise.all(old.slice(0, 200).map((b) => store.delete(b.key)));
}

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
}

export const config = { path: "/api/live" };
