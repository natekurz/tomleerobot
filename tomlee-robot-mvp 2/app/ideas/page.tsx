'use client';
import useSWR from 'swr';
import Link from 'next/link';

const fetcher = (url: string) => fetch(url).then(r => r.json());

export default function IdeasPage() {
  const { data } = useSWR('/api/ideas', fetcher, { refreshInterval: 60000 });
  return (
    <div>
      <h2>Idea Cards</h2>
      <div className="grid">
        {(data ?? []).map((x: any) => (
          <div key={x.id} className="card">
            <div className="badge">{x.symbol}</div>
            <h3 style={{margin:'8px 0'}}>{x.title}</h3>
            <p className="small">{x.thesis}</p>
            <div className="kpiRow">
              <div className="kpiBox"><strong>Entry</strong> {x.entry}</div>
              <div className="kpiBox"><strong>Stop</strong> {x.stop}</div>
              <div className="kpiBox"><strong>Target</strong> {x.target}</div>
              <div className="kpiBox"><strong>Conviction</strong> {x.conviction}/5</div>
            </div>
            <div style={{marginTop:12, display:'flex', gap:8}}>
              <Link className="btn" href={`/ideas/${x.id}`}>View</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
