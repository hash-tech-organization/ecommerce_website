'use client';

import Image from 'next/image';
import Link from 'next/link';
import Form from 'next/form';
import { useState } from 'react';
import { money } from '@/lib/types';
import { Icon } from './icon';
import type { SearchProduct } from './store';
import './header-search.css';

const suggestedHandles = [
  'pajama-sets-for-women-comfy-sleep',
  'sajiero-half-body-high-waist-shaper',
  'cotton-brief-panty-arvia-maroon',
  'high-waist-control-soft-cotton-panty-skin',
];

const trendingSearches = ['Bras', 'PJ sets', 'Body shapers', 'Lingerie', 'Panties'];
const trendingPatterns: Record<string, RegExp> = {
  bras: /\bbra\b/i,
  'pj sets': /\b(pajama|pyjama|pj)\b/i,
  'body shapers': /\b(shaper|shapewear)\b/i,
  panties: /\b(panty|panties)\b/i,
};

export function HeaderSearch({ products, onClose }: { products: SearchProduct[]; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const search = query.trim().toLowerCase();
  const suggested = suggestedHandles.flatMap(handle => {
    const product = products.find(product => product.handle === handle);
    return product ? [product] : [];
  });
  const pattern = trendingPatterns[search];
  const matches = search
    ? products.filter(product => pattern
      ? pattern.test(product.title)
      : search.split(/\s+/).every(word => product.title.toLowerCase().includes(word))).slice(0, 4)
    : (suggested.length ? suggested : products.slice(0, 4));

  return <div className="header-search">
    <Form className="header-search-form" action="/search" role="search" onSubmit={onClose}>
      <Icon name="search" width={18} height={18} className="header-search-symbol" />
      <input autoFocus type="search" name="q" aria-label="Search products" placeholder="Search" autoComplete="off" value={query} onChange={event => setQuery(event.target.value)} />
      <button type="button" className="header-search-close" onClick={onClose} aria-label="Close search"><Icon name="close" width={14} height={14} /></button>
    </Form>
    <div className="header-search-content">
      <div className="header-search-trending">
        <h2>Trending searches</h2>
        <div className="header-search-chips">
          {trendingSearches.map(term => <button type="button" key={term} onClick={() => setQuery(term)}>{term}</button>)}
        </div>
      </div>
      <section className="header-search-products" aria-label="Suggested products">
        <h2>Products</h2>
        <div className="header-search-grid" aria-live="polite" aria-atomic="true">
          {matches.map(product => <Link className="header-search-product" href={`/products/${product.handle}`} onClick={onClose} key={product.handle}>
            <div className="header-search-photo">
              <Image src={product.image} alt={product.title} width={300} height={375} unoptimized />
              {product.compareAt > product.price && <span className="header-search-discount">-{Math.round((1 - product.price / product.compareAt) * 100)}%</span>}
            </div>
            <p className="header-search-name" title={product.title}>{product.title}</p>
            <div className="header-search-price"><strong>{money(product.price)}</strong>{product.compareAt > product.price && <s>{money(product.compareAt)}</s>}</div>
          </Link>)}
          {!matches.length && <p className="header-search-empty">No products found. Try a different search.</p>}
        </div>
        {search && <Link className="header-search-all" href={`/search?q=${encodeURIComponent(query.trim())}`} onClick={onClose}>View all results<Icon name="arrow" width={16} height={16} /></Link>}
      </section>
    </div>
  </div>;
}
