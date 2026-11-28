// ALL backend calls live here. With VITE_API_URL empty, everything runs on mock data.
// When the backend is ready: set VITE_API_URL, then fix the paths/shapes marked TODO.
const BASE = import.meta.env.VITE_API_URL || "";
const MOCK = !BASE;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const B58 = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
export const fakeSig = () => Array.from({ length: 64 }, () => B58[(Math.random() * B58.length) | 0]).join("");

async function http(path, body) {
  const res = await fetch(BASE + path, {
    method: body ? "POST" : "GET",
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`Request failed (${res.status}). Try again.`);
  return res.json();
}

export async function postRequest(req) {                 // TODO path: POST /requests
  if (MOCK) { await wait(400); return { id: "req_1", ...req }; }
  return http("/requests", req);
}
export async function getOffers(requestId, budget) {     // TODO path: GET /requests/:id/offers
  if (MOCK) {
    await wait(500);
    return [{ id: "off_1", teacher: "Tobi", level: "400L", rating: 4.9, sessions: 38, badge: "Organic Chem Mentor", price: budget, eta: "20 min", plan: "I’ll walk you through the mechanism step by step, then quiz you." }];
  }
  return http(`/requests/${requestId}/offers`);
}
// TODO: replace the three escrow calls with Anchor calls (fund / release / refund) using the IDL.
export async function fundEscrow({ offer }) {
  if (MOCK) { await wait(700); return { signature: fakeSig() }; }
  return http("/escrow/fund", { offerId: offer.id });
}
export async function releaseEscrow() {
  if (MOCK) { await wait(700); return { signature: fakeSig() }; }
  return http("/escrow/release", {});
}
export async function refundEscrow() {
  if (MOCK) { await wait(700); return { signature: fakeSig() }; }
  return http("/escrow/refund", {});
}
export async function generateFlashcards(notes) {         // TODO path: POST /studyforge/flashcards
  if (!MOCK) return http("/studyforge/flashcards", { notes });
  await wait(600);
  const sentences = notes.split(/(?<=[.!?])\s+/).filter((s) => s.split(" ").length > 4).slice(0, 8);
  return sentences.map((s) => {
    const key = s.replace(/[.,!?]/g, "").split(" ").reduce((a, b) => (b.length > a.length ? b : a));
    return { q: s.replace(key, "_____"), a: key };
  });
}
