export type Asset = {
  slug: string
  name: string
  category: string
  brand?: string
  model?: string
  year?: number
  current_value: number
  initial_value: number
  rarity?: string
  condition?: number
  description?: string
  images: {url:string,isPrimary?:boolean}[]
  ml_forecast?: any
}


export const MOCK_ASSETS: Asset[] = [
  { slug:'rolex-submariner-126610', name:'Rolex Submariner 126610', category:'WATCHES', brand:'Rolex', model:'Submariner', year:2021, current_value:12500, initial_value:11000, rarity:'RARE', condition:9, description:'Iconico diver in acciaio.', images:[{url:'/mock/watches/submariner.jpg', isPrimary:true}], ml_forecast:{fairValue:12800,d30:0.02} },
  { slug:'patek-5711', name:'Patek Philippe Nautilus 5711', category:'WATCHES', brand:'Patek Philippe', model:'Nautilus 5711', year:2019, current_value:98000, initial_value:120000, rarity:'LEGENDARY', condition:8, description:'Il re del casual-chic.', images:[{url:'/mock/watches/nautilus.jpg', isPrimary:true}], ml_forecast:{fairValue:100000,d30:-0.01} },
  { slug:'warhol-marilyn', name:'Andy Warhol — Marilyn', category:'FINE_ART', brand:'Andy Warhol', model:'Screenprint', year:1967, current_value:450000, initial_value:380000, rarity:'RARE', condition:8, description:'Icona Pop Art.', images:[{url:'/mock/art/warhol.jpg', isPrimary:true}] },
  { slug:'ferrari-250gto', name:'Ferrari 250 GTO (replica)', category:'CARS', brand:'Ferrari', model:'250 GTO', year:1962, current_value:2100000, initial_value:1800000, rarity:'LEGENDARY', condition:7, description:'Replica collezionistica di alto livello.', images:[{url:'/mock/cars/250gto.jpg', isPrimary:true}] },
  { slug:'cartier-love-bracelet', name:'Cartier Love Bracelet', category:'JEWELRY', brand:'Cartier', model:'Love', year:2018, current_value:8900, initial_value:7500, rarity:'COMMON', condition:9, description:'Bracciale in oro giallo 18k.', images:[{url:'/mock/jewelry/cartier-love.jpg', isPrimary:true}] },
  { slug:'romanee-conti-2005', name:'Romanée-Conti 2005', category:'WINE', brand:'DRC', model:'Romanée-Conti', year:2005, current_value:28000, initial_value:24000, rarity:'RARE', condition:10, description:'Borgogna mitico.', images:[{url:'/mock/wine/rc-2005.jpg', isPrimary:true}] }
]

// Ledger mock per simulare le tx di mint
const ledger: string[] = [];

export function simulateMint(assetSlug: string, amount: number) {
  const tx = `MINT:${assetSlug}:${amount}:${Date.now()}`;
  ledger.push(tx);

  // txHash in base64 (compatibile SSR/Browser)
  let txHash: string;
  if (typeof window === 'undefined') {
    txHash = Buffer.from(tx).toString('base64');
  } else {
    txHash = typeof btoa !== 'undefined' ? btoa(tx) : Buffer.from(tx).toString('base64');
  }

  return { txHash };
}

export function getLedger() {
  return ledger.slice(-20);
}



export const CATEGORY_DISTRIBUTION = [
  { key:'WATCHES', label:'Watches', value: 38 },
  { key:'FINE_ART', label:'Fine Art', value: 24 },
  { key:'CARS', label:'Collector Cars', value: 18 },
  { key:'JEWELRY', label:'Jewelry', value: 10 },
  { key:'WINE', label:'Wine & Spirits', value: 10 }
]




export const NEWS_FEED = [
  { id:'n1', title:'Christie\'s announces fall marquee sale calendar', source:'MarketWire', ts: Date.now()-3600*1000, tag:'AUCTION' },
  { id:'n2', title:'Vintage Rolex Submariner index edges higher', source:'AAS-Fix', ts: Date.now()-7200*1000, tag:'INDEX' },
  { id:'n3', title:'Blue-chip art lending hits new record', source:'DeFi Desk', ts: Date.now()-10800*1000, tag:'CREDIT' },
  { id:'n4', title:'Ferrari 250 GTO tops private sale whisper', source:'Collector Cars', ts: Date.now()-14400*1000, tag:'RUMOR' }
]
