import { Card } from '@/components/ui'
export default function Guida(){
  return (
    <div className="space-y-6">
      <Card title="Guida di presentazione (Pitch)">
        <ol className="list-decimal pl-5 space-y-1 text-white/80">
          <li>Homepage → KPI (Live), Timeseries, Donut+Heatmap, News, Movers, Chain</li>
          <li>Search → Discovery</li>
          <li>Asset Detail → Fractional + Predictions</li>
          <li>Appraise → Wizard (mock)</li>
          <li>Mint → LTV + tx-hash</li>
          <li>Portfolio → KPI + Report</li>
          <li>Swap → Liquidity (mock)</li>
          <li>Leaderboard → Copy trading</li>
        </ol>
      </Card>
    </div>
  )
}
