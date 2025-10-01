'use client'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'

type Slice = { key:string; label:string; value:number }
const COLORS = ['url(#g0)','url(#g1)','url(#g2)','url(#g3)','url(#g4)']

export default function Donut({data}:{data:Slice[]}){
  return (
    <div className="relative w-full h-72">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <defs>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="6" result="coloredBlur"/>
              <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
            <radialGradient id="g0" cx="50%" cy="50%" r="80%"><stop offset="0%" stopColor="#00FFF0"/><stop offset="100%" stopColor="#00B3A8"/></radialGradient>
            <radialGradient id="g1" cx="50%" cy="50%" r="80%"><stop offset="0%" stopColor="#FFD700"/><stop offset="100%" stopColor="#B89100"/></radialGradient>
            <radialGradient id="g2" cx="50%" cy="50%" r="80%"><stop offset="0%" stopColor="#7C5CFF"/><stop offset="100%" stopColor="#4026B8"/></radialGradient>
            <radialGradient id="g3" cx="50%" cy="50%" r="80%"><stop offset="0%" stopColor="#FF5CA8"/><stop offset="100%" stopColor="#B82064"/></radialGradient>
            <radialGradient id="g4" cx="50%" cy="50%" r="80%"><stop offset="0%" stopColor="#2EE6FF"/><stop offset="100%" stopColor="#007C91"/></radialGradient>
          </defs>
          <Pie data={data} dataKey="value" nameKey="label" innerRadius={70} outerRadius={110} paddingAngle={4} stroke="#0A0E14" strokeWidth={3} filter="url(#glow)">
            {data.map((_, i) => (<Cell key={i} fill={COLORS[i % COLORS.length]} />))}
          </Pie>
          <Tooltip contentStyle={{ background: 'rgba(20,24,33,0.95)', border:'1px solid rgba(255,255,255,0.1)'}} itemStyle={{ color: 'white' }}/>
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="text-center">
          <div className="text-3xl font-extrabold">Mix</div>
          <div className="text-white/60 text-xs">per categoria</div>
        </div>
      </div>
    </div>
  )
}
