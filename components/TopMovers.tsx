'use client'
import { Card } from '@/components/ui'
import { MOCK_ASSETS } from '@/lib/mock'

function computeMovers(){
  return [...MOCK_ASSETS].map(a=>{
    const deltaPct = ((a.current_value - a.initial_value)/a.initial_value)*100
    return { name:a.name, slug:a.slug, deltaPct, value:a.current_value }
  }).sort((a,b)=>Math.abs(b.deltaPct)-Math.abs(a.deltaPct)).slice(0,5)
}

export default function TopMovers(){
  const movers = computeMovers()
  return (
    <Card title="Top Movers (Δ%)" subtitle="Ultime variazioni rispetto al valore iniziale (mock)">
      <div className="divide-y divide-white/10">
        {movers.map(m => (
          <div key={m.slug} className="py-2 flex items-center justify-between">
            <div className="truncate pr-3">{m.name}</div>
            <div className={m.deltaPct>=0?'text-success':'text-danger'}>
              {m.deltaPct>=0?'+':''}{m.deltaPct.toFixed(1)}%
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
