'use client'
import { useEffect, useMemo, useState } from 'react'
import { SectionIntro, Card, Grid, Button } from '@/components/ui'
import AssetCard from '@/components/AssetCard'
import Donut from '@/components/Donut'
import MiniSpark from '@/components/MiniSpark'
import NewsFeed from '@/components/NewsFeed'
import Timeseries from '@/components/Timeseries'
import Heatmap from '@/components/Heatmap'
import TopMovers from '@/components/TopMovers'
import ChainPanel from '@/components/ChainPanel'
import { MOCK_ASSETS, CATEGORY_DISTRIBUTION } from '@/lib/mock'

function genTS(seed=100){
  const out = []; let v=seed
  for(let i=0;i<60;i++){ v += (Math.random()-0.45)*2; out.push({t:String(i), v: Math.max(0,v)}) }
  return out
}

export default function HomePage(){
  const [live,setLive] = useState(false)
  const [ts,setTs] = useState(genTS(120))
  const [kpi,setKpi] = useState({ nav: 4.31, users: 127.42, vol: 12.7, supply: 245.3 })

  useEffect(()=>{
    if(!live) return
    const id = setInterval(()=>{
      // jitter KPI & timeseries
      setTs(prev=>[...prev.slice(1), {t:String(+prev[prev.length-1].t+1), v: Math.max(0, prev[prev.length-1].v + (Math.random()-0.5)*1.5)}])
      setKpi(p=>({ nav: +(p.nav + (Math.random()-0.5)*0.01).toFixed(2),
                   users: +(p.users + (Math.random()-0.5)*0.02).toFixed(2),
                   vol: +(p.vol + (Math.random()-0.5)*0.05).toFixed(2),
                   supply: +(p.supply + (Math.random()-0.5)*0.03).toFixed(2) }))
    }, 1500)
    return ()=>clearInterval(id)
  }, [live])

  const heat = useMemo(()=>CATEGORY_DISTRIBUTION.map(c=>({label:c.label, value:c.value})),[])

  return (
    <div className="space-y-8">
      <SectionIntro title="Come presentarla (Homepage Dashboard)"
        points={[
          "KPI con sparkline e modalità 'Live' (simulata)",
          "Donut gradient+glow per mix categorie, Heatmap di allocazione",
          "Timeseries NAV, News & Signals, Top Movers, Blockchain mock ERC20"
        ]}
      />

      {/* KPI row */}
      <div className="flex items-center justify-between">
        <div className="text-white/70 text-sm">Modalità Live:</div>
        <button className={"px-3 py-1 rounded-full border border-white/10 " + (live?'bg-primary text-black':'bg-white/5')} onClick={()=>setLive(v=>!v)}>
          {live?'ON':'OFF'}
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <div className="text-sm text-white/60">Total Vault NAV</div>
          <div className="text-2xl font-bold">€ {kpi.nav.toFixed(2)}B</div>
          <MiniSpark points={[100,110,108,115,120,118,123,127,129]} />
        </Card>
        <Card>
          <div className="text-sm text-white/60">Active Users</div>
          <div className="text-2xl font-bold">{kpi.users.toFixed(2)}k</div>
          <MiniSpark points={[50,52,54,53,55,57,60,61,63]} />
        </Card>
        <Card>
          <div className="text-sm text-white/60">24h Volume</div>
          <div className="text-2xl font-bold">€ {kpi.vol.toFixed(2)}M</div>
          <MiniSpark points={[8,9,8.5,10,9.2,10.8,11.5,12.1,12.7]} />
        </Card>
        <Card>
          <div className="text-sm text-white/60">STIMA Supply</div>
          <div className="text-2xl font-bold">{kpi.supply.toFixed(1)}M</div>
          <MiniSpark points={[240,241,241.5,242,243,244,244.6,245,245.3]} />
        </Card>
      </div>

      {/* Timeseries + Donut + News */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2" title="NAV — 60 ticks (demo)" subtitle="Andamento simulato">
          <Timeseries data={ts} />
        </Card>
        <TopMovers/>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2" title="Asset Mix" subtitle="Distribuzione per categoria (demo)">
          <Donut data={CATEGORY_DISTRIBUTION} />
          <div className="mt-4">
            <Heatmap tiles={heat} />
          </div>
        </Card>
        <NewsFeed/>
      </div>

      {/* Featured assets */}
      <Card title="Featured Assets" subtitle="Demo con dati mock e immagini">
        <Grid>
          {MOCK_ASSETS.map(a => (<AssetCard key={a.slug} asset={a}/>))}
        </Grid>
      </Card>

      <ChainPanel/>

      <div className="flex gap-3">
        <Button>Start Tokenizing</Button>
        <Button variant="outline" onClick={()=>window.location.href='/guida'}>Mostra Guida Pitch</Button>
      </div>
    </div>
  )
}
