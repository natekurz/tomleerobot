'use client';
import { useState } from 'react';

export default function AlertsPage() {
  const [threshold, setThreshold] = useState(0.6);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  async function save() {
    setSaving(true);
    setMsg(null);
    const res = await fetch('/api/alerts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: 'demo-user',
        triggerType: 'prob',
        threshold,
        scope: ['SPY','QQQ','IWM']
      })
    });
    const j = await res.json();
    setSaving(false);
    setMsg(res.ok ? 'Alert saved.' : 'Error: ' + JSON.stringify(j));
  }

  return (
    <div>
      <h2>Alerts</h2>
      <p className="small">Get notified when probability exceeds your threshold.</p>
      <div className="card">
        <label>Probability threshold: {Math.round(threshold*100)}%</label>
        <input
          type="range"
          min={0.5} max={0.9} step={0.01}
          value={threshold}
          onChange={e => setThreshold(parseFloat(e.target.value))}
          style={{ width:'100%' }}
        />
        <div style={{marginTop:12}}>
          <button className="btn" onClick={save} disabled={saving}>Save alert</button>
        </div>
        {msg && <p style={{marginTop:10}} className="small">{msg}</p>}
      </div>
    </div>
  );
}
