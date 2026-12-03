import { useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Button, Catalogue, Layout, PageIntro, Section } from './ui'
import { Home, Information } from './content'
import { categories, treatments, priceLabel, timeLabel } from './catalog'
import { site } from './config'
import pages from './pages.json'
import './style.css'

const overviewImages: Record<string, string> = {about:'hero',team:'hero',book:'massage',contact:'hero',shop:'skincare',reviews:'facial','gift-vouchers':'massage',offers:'massage',treatments:'facial'}

function App() {
  const location = useLocation()
  const page = location.pathname.replace(/^\/|\/$/g, '')
  const item = page.startsWith('treatment/') ? treatments.find(entry => 'treatment/' + entry.id === page) : undefined
  const category = categories.find(entry => entry.id === page)
  const info = Object.hasOwn(pages, page) ? pages[page as keyof typeof pages] : pages['404']
  const title = item?.name ?? category?.title ?? info[0]
  const description = item?.description ?? category?.description ?? info[1]

  useEffect(() => {
    const itemCategory = item && categories.find(group => group.id === item.category)?.title
    document.title = (page ? title + (itemCategory ? ' | ' + itemCategory : '') + ' | ' : '') + site.name + ' | Petone'
    function meta(key: string, value: string, attr = 'name') {
      let tag = document.head.querySelector<HTMLMetaElement>('meta[' + attr + '="' + key + '"]')
      if (!tag) {tag = document.createElement('meta'); tag.setAttribute(attr,key); document.head.append(tag)}
      tag.content = value
    }
    meta('description', description)
    meta('og:title', document.title, 'property')
    meta('og:description', description, 'property')
    window.scrollTo(0,0)
    if (location.key !== 'default') document.getElementById('main')?.focus({preventScroll:true})
  }, [description, item, page, title, location.key])

  return <Layout><motion.div key={location.pathname} initial={{opacity:.85}} animate={{opacity:1}} transition={{duration:.24}}>
    {!page ? <Home/> : <><PageIntro title={title} description={description} image={item?.image ?? category?.image ?? overviewImages[page] ?? 'hero'}/>
    {item ? <Section><div className="prose"><p className="eyebrow">Treatment menu</p><h2>{priceLabel(item.price)} · {timeLabel(item.minutes ?? item.freshaMinutes)}</h2>
      {item.availability === 'listed' && <p className="status">Listed on Fresha · {priceLabel(item.freshaPrice ?? item.price)} · {timeLabel(item.freshaMinutes ?? item.minutes)}</p>}
      <h3>What to expect</h3><p>{item.benefits}</p><h3>Preparation</h3><p>{item.preparation}</p><h3>Aftercare</h3><p>{item.aftercare}</p>
      <div className="actions"><Button to={item.booking}>{item.availability === 'listed' ? 'Book on Fresha' : 'Check on Fresha'}</Button><Button to={'/' + item.category} secondary>Browse Category</Button></div><p><a href={item.source}>Original menu source</a></p>
    </div></Section> : category || page === 'treatments' ? <><Catalogue key={page} category={category?.id}/>{page === 'advanced-skin' && <Section><div className="actions"><Button to="/dermapen">Dermapen</Button><Button to="/biorepeel" secondary>BioRePeel</Button></div></Section>}{page === 'spa-packages' && <Section><Link to="/skin-packages">Explore skin packages</Link></Section>}</> : <Information page={page}/>}</>}
  </motion.div></Layout>
}
createRoot(document.getElementById('root')!).render(<HashRouter><App/></HashRouter>)
