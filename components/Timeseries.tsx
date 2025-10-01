'use client'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

type P = { data: { t:string; v:number }[] }

export default function Timeseries({data}:P){
  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="ts" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00FFF0" stopOpacity={0.9}/>
              <stop offset="100%" stopColor="#00FFF0" stopOpacity={0.05}/>
            </linearGradient>
          </defs>
          <XAxis dataKey="t" hide/>
          <YAxis hide/>
          <Tooltip contentStyle={{ background: 'rgba(20,24,33,0.95)', border:'1px solid rgba(255,255,255,0.1)'}} itemStyle={{ color: 'white' }}/>
          <Area type="monotone" dataKey="v" stroke="#00FFF0" fill="url(#ts)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
