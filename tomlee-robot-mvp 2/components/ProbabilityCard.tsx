type Props = {
  symbol: string;
  horizon: string;
  probUp: number;
  conf: [number, number];
};

export default function ProbabilityCard({ symbol, horizon, probUp, conf }: Props) {
  const pct = Math.round(probUp * 100);
  const [lo, hi] = conf.map(x => Math.round(x * 100));
  const color = pct >= 55 ? 'var(--success)' : pct <= 45 ? 'var(--danger)' : 'var(--text)';
  return (
    <div className="card">
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <div className="badge"><strong>{symbol}</strong> • {horizon.toUpperCase()}</div>
        <div className="small">CI {lo}%–{hi}%</div>
      </div>
      <div style={{marginTop:12}} className="kpi" aria-label="Probability">{pct}%</div>
      <div className="small">Chance it closes higher over the horizon.</div>
    </div>
  );
}
