export default function Wallet({ wallet }) {
  return (
    <>
      <h2>Wallet</h2>
      <div className="hero">
        <div>Available</div>
        <div className="num big">{wallet.bal} $PSTUD</div>
        <div>{wallet.esc} in escrow</div>
      </div>
      <div className="card">
        <h3>History</h3>
        {wallet.hist.length === 0 && <p className="muted">Nothing yet. Fund an escrow to see your first transaction.</p>}
        {wallet.hist.map((h, i) => (
          <div key={i} style={{ marginTop: 12 }}>
            <div className="row"><span>{h.t}</span><span className="num amber">{h.a}</span></div>
            <div className="sig">{h.s}</div>
          </div>
        ))}
      </div>
    </>
  );
}
