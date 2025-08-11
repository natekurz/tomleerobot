import { prisma } from '../lib/db';

async function main() {
  // Clear existing
  await prisma.prediction.deleteMany();
  await prisma.signal.deleteMany();
  await prisma.backtest.deleteMany();
  await prisma.idea.deleteMany();

  const now = new Date();
  const symbols = ['SPY','QQQ','IWM'];
  const horizons = ['1d','5d'];

  // Seed predictions
  for (const h of horizons) {
    for (const s of symbols) {
      const probUp = Math.max(0.05, Math.min(0.95, 0.5 + (Math.random()-0.5)*0.3));
      const width = 0.1 + Math.random()*0.1;
      await prisma.prediction.create({
        data: {
          horizon: h,
          symbol: s,
          probUp,
          confLow: Math.max(0, probUp - width/2),
          confHigh: Math.min(1, probUp + width/2),
          modelVersion: 'mvp-0.1'
        }
      });
    }
  }

  const s1 = await prisma.signal.create({
    data: {
      name: 'Index Direction (1D)',
      description: 'Ensemble of breadth/vol/liquidity features predicting next-day index direction.',
      liveSince: new Date(now.getFullYear(), now.getMonth()-1, now.getDate()),
      sharpeLive: 1.2,
      brierLive: 0.18
    }
  });

  await prisma.backtest.create({
    data: {
      signalId: s1.id,
      period: '2018-01-02..2025-08-01',
      cagr: 0.19,
      maxDD: -0.11,
      sharpe: 1.35,
      turnover: 1.2,
      costsAssumed: 0.0005
    }
  });

  const ideaLinks = JSON.stringify([
    "https://www.bls.gov/",
    "https://www.federalreserve.gov/",
    "https://www.sec.gov/edgar.shtml"
  ]);

  await prisma.idea.create({
    data: {
      title: "Overweight QQQ for 5D window",
      thesis: "Favorable earnings drift + easing implied vol + strong breadth thrust in megacap tech.",
      symbol: "QQQ",
      entry: 470.0,
      stop: 455.0,
      target: 490.0,
      expiry: new Date(now.getFullYear(), now.getMonth(), now.getDate()+7),
      links: ideaLinks,
      conviction: 4
    }
  });

  await prisma.idea.create({
    data: {
      title: "Contrarian: Fade IWM bounce 1D",
      thesis: "Credit spreads widening, small-cap breadth weak; short-dated mean reversion likely.",
      symbol: "IWM",
      entry: 205.0,
      stop: 210.0,
      target: 198.0,
      expiry: new Date(now.getFullYear(), now.getMonth(), now.getDate()+3),
      links: ideaLinks,
      conviction: 2
    }
  });

  console.log('Seed complete.');
}

main().then(()=>process.exit(0)).catch(e=>{console.error(e);process.exit(1);});
