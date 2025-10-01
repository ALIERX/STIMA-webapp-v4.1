import { SectionIntro, Card, Grid, Stat, Button } from '@/components/ui'
import AssetCard from '@/components/AssetCard'
import { MOCK_ASSETS } from '@/lib/mock'

function sum(arr:number[]){ return arr.reduce((a,b)=>a+b,0) }

export default function PortfolioPage(){
  const total = sum(MOCK_ASSETS.map(a=>a.current_value))
  const pnl = sum(MOCK_ASSETS.map(a=>a.current_value - a.initial_value))
  return (
    <div className="space-y-6">
      <SectionIntro title="Come presentarla (Portfolio)" points={["KPI + grafico","P&L e azioni rapide","Copy-Trading"]}/>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card><div className="text-sm text-white/60">Total Value</div><div className="text-2xl font-bold">€ {total.toLocaleString('it-IT')}</div></Card>
        <Card><div className="text-sm text-white/60">P&L</div><div className="text-2xl font-bold">{pnl>=0?'+':''}€ {pnl.toLocaleString('it-IT')}</div></Card>
        <Card><div className="text-sm text-white/60">Staked Value</div><div className="text-2xl font-bold">€ 12.000</div></Card>
        <Card><div className="text-sm text-white/60">Liquid Tokens</div><div className="text-2xl font-bold">6.100 STIMA</div></Card>
      </div>
      <Card title="I tuoi asset">
        <Grid>{MOCK_ASSETS.map(a => <AssetCard key={a.slug} asset={a}/>)}</Grid>
        <div className="mt-4"><Button variant="outline">Esporta Report</Button></div>
      </Card>
    </div>
  )
}
