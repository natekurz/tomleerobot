'use client';
import useSWR from 'swr';
import { useParams } from 'next/navigation';

const fetcher = (url: string) => fetch(url).then(r => r.json());

export default function IdeaDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const { data: ideas } = useSWR('/api/ideas', fetcher);
  const idea = (ideas ?? []).find((x: any) => x.id === id);

  const { data: backtest } = useSWR(() => id ? `/api/ideas/${id}/backtest` : null, fetcher);

  if (!idea) return <div>Loading…</div>;

  const links: string[] = (() => {
    try { return JSON.parse(idea.links); } catch { return []; }
  })();

  return (
    <div>
      <div className="badge">{idea.symbol}</div>
      <h2 style={{margin:'8px 0'}}>{idea.title}</h2>
      <p>{idea.thesis}</p>
      <div className="kpiRow">
        <div className="kpiBox"><strong>Entry</strong> {idea.entry}</div>
        <div className="kpiBox"><strong>Stop</strong> {idea.stop}</div>
        <div className="kpiBox"><strong>Target</strong> {idea.target}</div>
        <div className="kpiBox"><strong>Conviction</strong> {idea.conviction}/5</div>
      </div>
      <h3 style={{marginTop:16}}>Backtest (signal family)</h3>
      {backtest ? (
        <div className="grid">
          <div className="card"><div className="small">CAGR</div><div className="kpi">{Math.round(backtest.cagr*100)}%</div></div>
          <div className="card"><div className="small">Max DD</div><div className="kpi">{Math.round(backtest.maxDD*100)}%</div></div>
          <div className="card"><div className="small">Sharpe</div><div className="kpi">{backtest.sharpe}</div></div>
          <div className="card"><div className="small">Turnover</div><div className="kpi">{backtest.turnover}</div></div>
        </div>
      ) : <div>Loading backtest…</div>}
      <h3 style={{marginTop:16}}>Sources</h3>
      <ul>
        {links.map((u, i) => <li key={i}><a href={u} target="_blank" rel="noreferrer">{u}</a></li>)}
      </ul>
    </div>
  );
}
