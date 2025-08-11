'use client';
import useSWR from 'swr';
import ProbabilityCard from '@/components/ProbabilityCard';

const fetcher = (url: string) => fetch(url).then(r => r.json());

export default function HomePage() {
  const { data } = useSWR('/api/probabilities?horizon=1d', fetcher, { refreshInterval: 60000 });
  const { data: data5 } = useSWR('/api/probabilities?horizon=5d', fetcher, { refreshInterval: 60000 });

  return (
    <div>
      <h2>Today&apos;s Probabilities</h2>
      <div className="grid">
        {data?.data?.map((p: any) => (
          <ProbabilityCard key={p.id} symbol={p.symbol} horizon={p.horizon} probUp={p.probUp} conf={[p.confLow, p.confHigh]} />
        ))}
      </div>

      <h2 style={{marginTop:24}}>Next 5 Days</h2>
      <div className="grid">
        {data5?.data?.map((p: any) => (
          <ProbabilityCard key={p.id} symbol={p.symbol} horizon={p.horizon} probUp={p.probUp} conf={[p.confLow, p.confHigh]} />
        ))}
      </div>
    </div>
  );
}
