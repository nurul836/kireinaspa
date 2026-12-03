import { useState } from 'react'
import { Button, Section } from './ui'
import products from './products.json'

const categories = [...new Set(products.map(product => product.category))]
const currency = new Intl.NumberFormat('en-NZ', { style: 'currency', currency: 'NZD', currencyDisplay: 'code' })

export function Shop({ brands }: { brands: string[][] }) {
  const [selected, setSelected] = useState('')
  const visible = selected ? products.filter(product => product.category === selected) : products
  return <>
    <Section className="shop-catalogue">
      <div className="section-heading">
        <div><p className="eyebrow">Kireina skincare</p><h2>Care for your skin at home.</h2><p>Explore a selection from the Kireina online store. Check the store for current prices and availability.</p></div>
        <Button to="https://store.kireinaspa.co.nz/" secondary>Browse Full Store</Button>
      </div>
      <div className="shop-filters" role="group" aria-label="Filter products by category">
        {['', ...categories].map(category => <button key={category} type="button" aria-pressed={selected === category} onClick={() => setSelected(category)}>{category || 'All Products'}</button>)}
      </div>
      <p className="result-count" role="status">{visible.length} {visible.length === 1 ? 'product' : 'products'}</p>
      <div className="product-grid">
        {visible.map(product => <article key={product.handle} className="product-card">
          <a className="product-image" href={product.url} aria-label={product.name}><img src={import.meta.env.BASE_URL + 'images/products/' + product.handle + '.webp'} alt="" loading="lazy" decoding="async" /></a>
          <div className="product-content">
            <p className="eyebrow">{product.category}</p>
            <h3>{product.name}</h3>
            <p className="product-price">{product.from && 'From '}{currency.format(product.price)}</p>
            <p>{product.description}</p>
            <div className="actions">
              <Button to={product.url} secondary>View Product</Button>
              <Button to={product.url}>Shop Now</Button>
            </div>
          </div>
        </article>)}
      </div>
    </Section>
    <Section><div className="profiles">{brands.map(([name, description]) => <article key={name}><h2>{name}</h2><p>{description}</p></article>)}</div></Section>
  </>
}
