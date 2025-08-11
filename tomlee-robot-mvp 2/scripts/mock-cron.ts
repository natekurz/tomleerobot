import { prisma } from '../lib/db';

// Simulate a daily job that writes new predictions as immutable snapshots.
async function run() {
  const symbols = ['SPY','QQQ','IWM'];
  const horizons = ['1d','5d'];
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
  console.log('Mock cron wrote snapshots.');
}

run().then(()=>process.exit(0)).catch(e=>{console.error(e);process.exit(1);});
