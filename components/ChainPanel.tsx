'use client'
import { useEffect, useState } from 'react'
import { Card, Button } from '@/components/ui'
import { connectDemo, getAccount, balanceOf, faucet, transfer, approve, allowance, getEvents, tokenMeta } from '@/lib/chain'

export default function ChainPanel(){
  const [addr, setAddr] = useState<string>('0xDEMO000000000000000000000000000000000000')
  const [connected, setConnected] = useState<string | null>(null)
  const [bal, setBal] = useState<number>(0)
  const [to, setTo] = useState<string>('0x0000000000000000000000000000000000000001')
  const [amt, setAmt] = useState<number>(100)
  const [sp, setSp] = useState<string>('0xSPENDER0000000000000000000000000000000000')
  const [allow, setAllow] = useState<number>(0)
  const [events, setEvents] = useState<string[]>([])
  const meta = tokenMeta()

  function refresh(){
    const a = getAccount()
    if(a){ setConnected(a as string); setBal(balanceOf(a as any)) }
    setAllow(allowance((a||addr) as any, sp as any))
    setEvents(getEvents())
  }

  useEffect(()=>{ refresh() },[])

  return (
    <Card title="Blockchain Demo (ERC20 mock)" subtitle="Predisposta per aggancio ERC20 reale">
      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-3">
          <div className="text-sm text-white/60">Token: {meta.name} ({meta.symbol}) • Supply: {meta.totalSupply}</div>
          <div className="flex gap-2">
            <input className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 flex-1" value={addr} onChange={e=>setAddr(e.target.value)} />
            <Button onClick={()=>{connectDemo(addr as any); refresh()}}>Connect</Button>
          </div>
          <div className="text-white/80">Connected: <b>{connected||'—'}</b></div>
          <div className="text-white/80">Balance: <b>{bal}</b> {meta.symbol}</div>
          <div className="flex gap-2">
            <Button onClick={()=>{faucet((connected||addr) as any, 1000); refresh()}}>Faucet +1000</Button>
            <Button variant="outline" onClick={()=>{approve((connected||addr) as any, sp as any, 5000); refresh()}}>Approve 5k</Button>
          </div>
          <div className="text-sm text-white/60">Allowance for {sp}: <b>{allow}</b></div>
          <div className="grid grid-cols-2 gap-2">
            <input className="bg-white/5 border border-white/10 rounded-xl px-3 py-2" value={to} onChange={e=>setTo(e.target.value)} />
            <input type="number" className="bg-white/5 border border-white/10 rounded-xl px-3 py-2" value={amt} onChange={e=>setAmt(parseInt(e.target.value)||0)} />
          </div>
          <Button onClick={()=>{transfer((connected||addr) as any, to as any, amt); refresh()}}>Transfer</Button>
        </div>
        <div className="space-y-2">
          <div className="text-sm text-white/60">Event log</div>
          <div className="h-48 overflow-auto bg-white/5 border border-white/10 rounded-xl p-3 text-xs">
            {events.map((e,i)=>(<div key={i} className="opacity-80">{e}</div>))}
          </div>
        </div>
      </div>
      <div className="text-xs text-white/50 mt-3">Per mainnet/testnet reale: sostituisci queste funzioni con wagmi/ethers e ABI ERC20.</div>
    </Card>
  )
}
