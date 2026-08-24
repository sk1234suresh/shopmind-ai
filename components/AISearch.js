'use client';
import { useState } from 'react';
import Link from 'next/link';

const products=[
 {id:1,name:'ASUS TUF Gaming A15',price:'₹68,990',rating:'4.7',score:92,specs:'Ryzen 7 · 16GB · RTX 3050',store:'Amazon'},
 {id:2,name:'Lenovo LOQ Gaming',price:'₹65,990',rating:'4.6',score:89,specs:'Core i5 · 16GB · RTX 4050',store:'Flipkart'},
 {id:3,name:'HP Victus Gaming',price:'₹69,990',rating:'4.5',score:87,specs:'Core i7 · 16GB · RTX 3050',store:'Amazon'}
];

export default function AISearch(){
 const [query,setQuery]=useState(''); const [messages,setMessages]=useState([]); const [loading,setLoading]=useState(false);
 const search=()=>{if(!query.trim()||loading)return;const q=query.trim();setMessages(m=>[...m,{type:'user',text:q}]);setQuery('');setLoading(true);setTimeout(()=>{setMessages(m=>[...m,{type:'ai',text:'I found 3 strong matches. I ranked them using your budget, performance, specifications, ratings and overall value.'}]);setLoading(false)},900)};
 return <main className="ai-page">
  <header className="ai-header"><Link href="/" className="ai-logo"><span>✦</span>shopmind<small>AI</small></Link><Link href="/" className="back-link">← Back to Shop</Link></header>
  <section className="ai-layout">
   <aside className="ai-sidebar"><button className="new-search" onClick={()=>setMessages([])}>+ New Search</button><div className="history-title">RECENT SEARCHES</div>{['Gaming laptop under ₹70K','Best phone under ₹30K','Running shoes for beginners'].map(x=><button className="history-item" key={x} onClick={()=>setQuery(x)}>{x}</button>)}</aside>
   <section className="ai-chat">
    <div className="chat-header"><div className="ai-avatar">✦</div><div><h1>AI Shopping Assistant</h1><p>Your personal shopping intelligence</p></div><div className="online"><span/> Online</div></div>
    <div className="chat-content">
     {messages.length===0&&<div className="welcome"><div className="big-ai">✦</div><h2>What are you looking for?</h2><p>Tell me what you need and I&apos;ll find, compare and recommend the best products.</p><div className="suggestions"><button onClick={()=>setQuery('Best laptop under ₹70,000 for coding and gaming')}>💻 Laptop for coding</button><button onClick={()=>setQuery('Best phone under ₹30,000 with a good camera')}>📱 Phone under ₹30K</button><button onClick={()=>setQuery('Best running shoes under ₹5,000')}>👟 Running shoes</button></div></div>}
     {messages.map((m,i)=><div key={i} className={'message '+m.type}>{m.type==='ai'&&<div className="message-avatar">✦</div>}<div className="message-bubble">{m.text}</div></div>)}
     {loading&&<div className="message ai"><div className="message-avatar">✦</div><div className="typing"><span/><span/><span/></div></div>}
     {messages.some(m=>m.type==='ai')&&<div className="results"><div className="results-header"><div><span className="eyebrow">AI MATCHED</span><h3>Best matches for you</h3></div><span>{products.length} results</span></div><div className="ai-products">{products.map(p=><article className="ai-product" key={p.id}><div className="ai-product-image"><span className="match">{p.score}% Match</span><div className="fake-laptop"><div/></div></div><div className="ai-product-body"><span className="store">{p.store}</span><h4>{p.name}</h4><p>{p.specs}</p><div className="product-bottom"><strong>{p.price}</strong><span>⭐ {p.rating}</span></div><div className="product-actions"><Link href={'/compare?product='+p.id} className="compare-btn">Compare</Link><Link href={'/compare?product='+p.id} className="compare-btn dark-action">View →</Link></div></div></article>)}</div><div className="ai-verdict"><div className="verdict-icon">✦</div><div><span>AI VERDICT</span><h4>ASUS TUF Gaming A15</h4><p>Best overall choice for coding + gaming with the strongest performance-to-price balance.</p></div><strong>92/100</strong></div></div>}
    </div>
    <div className="chat-input-wrapper"><div className="chat-input"><span>✦</span><input value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>e.key==='Enter'&&search()} placeholder="Ask anything about products..."/><button onClick={search}>→</button></div><small>ShopMind AI can make mistakes. Check product details before purchasing.</small></div>
   </section>
  </section>
 </main>
}
