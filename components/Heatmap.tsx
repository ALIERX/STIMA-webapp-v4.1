'use client'
type Tile = { label:string, value:number }
export default function Heatmap({tiles}:{tiles:Tile[]}){
  const max = Math.max(...tiles.map(t=>t.value))
  return (
    <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
      {tiles.map(t=>{
        const alpha = Math.max(0.15, (t.value/max)||0.1)
        return (
          <div key={t.label} className="rounded-xl px-3 py-2 border border-white/10"
            style={{ background:`rgba(0,255,240,${alpha*0.25})` }}>
            <div className="text-xs text-white/70">{t.label}</div>
            <div className="font-semibold">{t.value.toFixed(1)}%</div>
          </div>
        )
      })}
    </div>
  )
}
