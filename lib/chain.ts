// Lightweight ERC20-like simulation for demo
export type Address = `0x${string}`

type Allowances = Record<string, number>
type Balances = Record<string, number>

const state = {
  name: 'STIMA Token',
  symbol: 'STIMA',
  decimals: 18,
  totalSupply: 1_000_000,
  balances: {} as Balances,
  allowances: {} as Record<string, Allowances>,
  events: [] as string[]
}

// simple wallet sim
let current: Address | null = '0xDEMO000000000000000000000000000000000000'

function ev(msg:string){ state.events.unshift(`${new Date().toISOString()} — ${msg}`); state.events = state.events.slice(0,50) }

export function getAccount(){ return current }
export function connectDemo(addr?:Address){ current = (addr||'0xDEMO000000000000000000000000000000000000'); ev(`connect ${current}`); return current }

export function balanceOf(addr:Address){ return state.balances[addr] || 0 }
export function faucet(addr:Address, amount:number){ state.balances[addr]=(state.balances[addr]||0)+amount; state.totalSupply+=amount; ev(`faucet +${amount} to ${addr}`); return true }
export function transfer(from:Address, to:Address, amount:number){
  if((state.balances[from]||0) < amount) throw new Error('Insufficient balance')
  state.balances[from]-=amount; state.balances[to]=(state.balances[to]||0)+amount; ev(`transfer ${amount} from ${from} to ${to}`); return true
}
export function approve(owner:Address, spender:Address, amount:number){
  state.allowances[owner]=state.allowances[owner]||{}
  state.allowances[owner][spender]=amount; ev(`approve ${spender} for ${amount} by ${owner}`); return true
}
export function allowance(owner:Address, spender:Address){ return (state.allowances[owner]||{})[spender]||0 }
export function getEvents(){ return state.events }
export function tokenMeta(){ return { name:state.name, symbol:state.symbol, decimals:state.decimals, totalSupply:state.totalSupply } }
