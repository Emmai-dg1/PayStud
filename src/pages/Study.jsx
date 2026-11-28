import { useState } from "react";
import { generateFlashcards } from "../api.js";

export default function Study() {
  const [notes, setNotes] = useState("");
  const [cards, setCards] = useState([]);
  const [i, setI] = useState(0);
  const [flip, setFlip] = useState(false);
  const [known, setKnown] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const forge = async () => {
    setBusy(true); setError("");
    try {
      const out = await generateFlashcards(notes);
      if (!out.length) throw new Error("Add a few full sentences of notes first.");
      setCards(out); setI(0); setKnown(0); setFlip(false);
    } catch (e) { setError(e.message); } finally { setBusy(false); }
  };
  const next = (k) => { setKnown(known + k); setI(i + 1); setFlip(false); };
  const reset = () => { setCards([]); setI(0); setKnown(0); };

  if (!cards.length) return (<>
    <h2 className="violet">StudyForge</h2>
    <p className="muted">Paste your notes. Cards come only from your notes.</p>
    <textarea placeholder="Paste notes here, one idea per sentence" value={notes} onChange={(e) => setNotes(e.target.value)} />
    {error && <p className="coral" role="alert">{error}</p>}
    <button className="violetbtn" disabled={busy} onClick={forge}>{busy ? "Reading your notes…" : "Generate flashcards"}</button>
  </>);

  if (i >= cards.length) return (<>
    <h2>Deck complete</h2>
    <div className="card"><p className="num mint big">{Math.round((known / cards.length) * 100)}% mastered</p><button onClick={reset}>New pack</button></div>
  </>);

  return (<>
    <h2 className="violet">Flashcards</h2>
    <div className="steps">{cards.map((_, n) => <i key={n} className={n < i ? "on" : ""} />)}</div>
    <button className="fc" onClick={() => setFlip(!flip)}>{flip ? cards[i].a : cards[i].q}</button>
    <p className="muted">Tap the card to flip.</p>
    <div className="row"><button className="alt" onClick={() => next(0)}>Review again</button><button className="go" onClick={() => next(1)}>Got it</button></div>
  </>);
}
