'use client'
import { NEWS_FEED } from '@/lib/mock'
import { Card, Tag } from './ui'

function timeAgo(ts:number){
  const secs = Math.floor((Date.now()-ts)/1000)
  if(secs<60) return `${secs}s ago`
  const mins = Math.floor(secs/60); if(mins<60) return `${mins}m ago`
  const hrs = Math.floor(mins/60); if(hrs<24) return `${hrs}h ago`
  const d = Math.floor(hrs/24); return `${d}d ago`
}

export default function NewsFeed(){
  return (
    <Card title="News & Signals" subtitle="Feed simulato (aggiornabile con API reali)">
      <div className="divide-y divide-white/10">
        {NEWS_FEED.map(n => (
          <div key={n.id} className="py-3 flex items-center gap-3">
            <Tag>{n.tag}</Tag>
            <div className="flex-1">
              <div className="font-medium">{n.title}</div>
              <div className="text-xs text-white/60">{n.source} • {timeAgo(n.ts)}</div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
