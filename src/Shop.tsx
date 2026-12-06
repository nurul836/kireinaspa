import { useState } from 'react'
import { Button, Section } from './ui'
import products from './products.json'
import collections from './collections.json'

const pageSize = 24

export default function Shop({ brands }: { brands: string[][] }) {
  const [collection, setCollection] = useState('')
  const [query, setQuery] = useState('')
  const [limit, setLimit] = useState(pageSize)
  const selected = collections.find(item => item.handle === collection)
  const search = query.trim().toLowerCase()
  const visible = products.filter(product =>
    (!collection || product.collectionHandles.includes(collection)) &&
    (!search || product.name.toLowerCase().includes(search)))
  return <>
    <Section className="shop-catalogue">
      <div className="section-heading">
        <div><p className="eyebrow">Kireina skincare</p><h2>Care for your skin at home.</h2><p>Explore the Kireina catalogue. Check each item on Shopify for its current price and availability.</p></div>
        <Button to="https://store.kireinaspa.co.nz/" secondary>Browse Full Store</Button>
      </div>
      <div className="filters">
        <label>Find a product<input type="search" value={query} onChange={event => {setQuery(event.target.value);setLimit(pageSize)}}/></label>
        <div><label htmlFor="shop-collection">Collection</label><select id="shop-collection" value={collection} onChange={event => {setCollection(event.target.value);setLimit(pageSize)}}>
          <option value="">All collections</option>
          {collections.map(item => <option key={item.handle} value={item.handle}>{item.title}</option>)}
        </select></div>
      </div>
      {selected && <p><a href={selected.url}>View {selected.title} on Shopify</a></p>}
      <p className="result-count" role="status">Showing {Math.min(limit,visible.length)} of {visible.length} products</p>
      <div className="product-grid">
        {visible.slice(0, limit).map(product => <article key={product.handle} className="product-card">
          {product.image && <a className="product-image" href={product.url} aria-label={product.name}><img src={import.meta.env.BASE_URL + 'images/products/' + product.handle + '.webp'} alt="" loading="lazy" decoding="async" /></a>}
          <div className="product-content">
            <h3>{product.name}</h3>
            {product.description && <p>{product.description}</p>}
            <div className="actions">
              <Button to={product.url} secondary>View Product</Button>
              <Button to={product.url}>Shop Now</Button>
            </div>
          </div>
        </article>)}
      </div>
      {limit < visible.length && <div className="actions centre"><button className="button secondary" type="button" onClick={() => setLimit(limit + pageSize)}>Show More Products</button></div>}
      <details className="faq"><summary>Browse all Shopify collections</summary><ul>{collections.map(item => <li key={item.handle}><a href={item.url}>{item.title}</a></li>)}</ul></details>
    </Section>
    <Section><div className="profiles">{brands.map(([name, description]) => <article key={name}><h2>{name}</h2><p>{description}</p></article>)}</div></Section>
  </>
}
