import { useMemo, useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { categories } from '../data'
import { useStore } from '../context/StoreContext'
export default function Products() {
  const { products } = useStore()
  const [params, setParams] = useSearchParams()
  const [category, setCategory] = useState(params.get('category') || 'All')
  const [search, setSearch] = useState('')
  useEffect(() => { setCategory(params.get('category') || 'All') }, [params])
  const filtered = useMemo(() => products.filter(p => (category === 'All' || p.category === category) && p.name.toLowerCase().includes(search.toLowerCase())), [products, category, search])
  const choose = (name) => { setCategory(name); setParams(name === 'All' ? {} : { category: name }) }
  return <main className="page-section container"><div className="page-title-row"><div><span className="eyebrow">THE FRESH STUFF</span><h1>Shop groceries</h1><p>Find the everyday essentials you love.</p></div><div className="search-box"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search groceries..."/></div></div>
    <div className="filter-row"><span><SlidersHorizontal size={16}/> Browse by</span><button className={category==='All'?'filter-chip active':'filter-chip'} onClick={()=>choose('All')}>All items</button>{categories.map(c=><button key={c.name} className={category===c.name?'filter-chip active':'filter-chip'} onClick={()=>choose(c.name)}>{c.emoji} {c.name}</button>)}</div>
    <div className="results-line"><b>{filtered.length} products</b><span>{category==='All'?'Showing everything':`Showing ${category}`}</span></div>
    {filtered.length ? <div className="product-grid">{filtered.map(p=><ProductCard key={p.id} product={p}/>)}</div> : <div className="empty-state"><span>🥕</span><h3>No groceries found</h3><p>Try another search or category.</p><button className="primary-btn" onClick={()=>{setSearch('');choose('All')}}>Clear filters</button></div>}
  </main>
}