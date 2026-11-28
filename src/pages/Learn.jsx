import { useState } from "react";
import { postRequest, getOffers, fundEscrow, releaseEscrow, refundEscrow } from "../api.js";

export default function Learn({ wallet, setWallet, setTab }) {
  const [step, setStep] = useState(0); // 0 form, 1 offers, 2 fund, 3 session, 4 confirm, 5 released, 6 refunded
  const [form, setForm] = useState({ course: "CHM 201", topic: "", budget: 60 });
  const [offer, setOffer] = useState(null);
  const [sig, setSig] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const fee = Math.round(form.budget * 0.05);

  const run = async (fn) => {
    setBusy(true); setError("");
    try { await fn(); } catch (e) { setError(e.message); } finally { setBusy(false); }
  };
  const addTx = (t, a, s) => setWallet((w) => ({ ...w, hist: [{ t, a, s }, ...w.hist] }));

  const post = () => run(async () => {
    if (form.budget > wallet.bal) throw new Error("Not enough $PSTUD. Top up your wallet first.");
    const req = await postRequest(form);
    const offers = await getOffers(req.id, form.budget);
    setOffer(offers[0]); setStep(1);
  });
  const fund = () => run(async () => {
    const { signature } = await fundEscrow({ offer });
    setWallet((w) => ({ ...w, bal: w.bal - form.budget, esc: form.budget }));
    addTx("Escrow funded", "−" + form.budget, signature); setStep(3);
  });
  const release = () => run(async () => {
    const { signature } = await releaseEscrow();
    setWallet((w) => ({ ...w, esc: 0 })); addTx("Payment released", "−0", signature); setSig(signature); setStep(5);
  });
  const refund = () => run(async () => {
    const { signature } = await refundEscrow();
    setWallet((w) => ({ ...w, bal: w.bal + w.esc, esc: 0 })); addTx("Escrow refunded", "+" + form.budget, signature); setStep(6);
  });
  const reset = () => { setStep(0); setForm({ ...form, topic: "" }); };

  const bar = step <= 4 && <div className="steps">{[0, 1, 2, 3, 4].map((i) => <i key={i} className={step >= i ? "on" : ""} />)}</div>;
  const err = error && <p className="coral" role="alert">{error}</p>;

  if (step === 0) return (<>
    <h2>Ask for help</h2>{bar}
    <label>Course<input value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })} /></label>
    <label>What are you stuck on?<input placeholder="e.g. SN1 vs SN2 reactions" value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })} /></label>
    <label>Budget: <span className="num amber">{form.budget}</span> $PSTUD (typical 40 to 80)
      <input type="range" min="20" max="150" value={form.budget} onChange={(e) => setForm({ ...form, budget: +e.target.value })} /></label>
    <p className="muted">PayStud supports teaching and guidance. Requests for finished graded work are blocked.</p>
    {err}<button disabled={busy} onClick={post}>{busy ? "Posting…" : "Post request"}</button>
  </>);

  if (step === 1) return (<>
    <h2>Offers</h2>{bar}
    <div className="card">
      <div className="row"><h3>{offer.teacher} · {offer.level}</h3><span className="amber num">★ {offer.rating}</span></div>
      <p className="muted">{offer.badge} · {offer.sessions} sessions</p>
      <p>“{offer.plan}”</p>
      <div className="row"><span className="num amber">{offer.price} $PSTUD</span><span className="muted">{offer.eta}</span></div>
      <button onClick={() => setStep(2)}>Accept offer</button>
    </div>
  </>);

  if (step === 2) return (<>
    <h2>Fund escrow</h2>{bar}
    <div className="card">
      <div className="row"><span>Session</span><span className="num">{form.budget} $PSTUD</span></div>
      <div className="row muted"><span>Platform fee (taken from the teacher)</span><span className="num">{fee}</span></div>
      <p className="muted">3% treasury · 1% Impactful Academic fund · 1% burned</p>
      <p><span className="lock">🔒</span> Your tokens stay locked until you confirm.</p>
      {err}<button disabled={busy} onClick={fund}>{busy ? "Funding…" : "Fund escrow"}</button>
    </div>
  </>);

  if (step === 3) return (<>
    <h2>Session room</h2>{bar}
    <div className="card row"><span>{offer.teacher}</span><span className="mint num">{form.budget} $PSTUD secured</span></div>
    <div className="msg t">Hi Ada! Today: {form.topic || "your topic"}. Can you send your notes?</div>
    <div className="msg l">Sent. I get lost at the carbocation step.</div>
    <div className="msg t">Draw the intermediate first, then ask what the nucleophile attacks.</div>
    <p className="muted">Goals: understand carbocation stability · do two practice problems</p>
    <button onClick={() => setStep(4)}>End session</button>
  </>);

  if (step === 4) return (<>
    <h2>How did it go?</h2>{bar}
    <div className="card">
      <p>Release <b className="num amber">{form.budget} $PSTUD</b> to {offer.teacher}?</p>
      {err}<button className="go" disabled={busy} onClick={release}>{busy ? "Releasing…" : "Release payment"}</button>
      <button className="bad" disabled={busy} onClick={refund}>Report an issue</button>
    </div>
  </>);

  if (step === 5) return (<>
    <h2 className="mint">Payment released</h2>
    <div className="card">
      <p>{offer.teacher} received {form.budget - fee} $PSTUD. Rating and reputation updated.</p>
      <p>🏅 Badge: <b>{offer.badge}</b></p>
      <div className="muted">Transaction</div><div className="sig">{sig}</div>
      <button className="alt" onClick={() => setTab("study")}>Turn this session into a revision pack</button>
      <button onClick={reset}>New request</button>
    </div>
  </>);

  return (<>
    <h2 className="coral">Refunded</h2>
    <div className="card"><p>{form.budget} $PSTUD is back in your wallet while the issue is reviewed.</p><button onClick={reset}>New request</button></div>
  </>);
}
