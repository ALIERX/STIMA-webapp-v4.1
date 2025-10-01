'use client'
export default function MiniSpark({points}:{points:number[]}){
  const w=120, h=36, pad=4
  const max = Math.max(...points), min = Math.min(...points)
  const d = points.map((v,i)=>{
    const x = pad + (i*(w-2*pad))/(points.length-1)
    const y = h - pad - ((v-min)/(max-min||1))*(h-2*pad)
    return `${i===0?'M':'L'}${x},${y}`
  }).join(' ')
  return (
    <svg width={w} height={h} className="opacity-80">
      <defs>
        <linearGradient id="spark" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#00FFF0"/><stop offset="1" stopColor="#7C5CFF"/>
        </linearGradient>
      </defs>
      <path d={d} fill="none" stroke="url(#spark)" strokeWidth="2" />
    </svg>
  )
}
