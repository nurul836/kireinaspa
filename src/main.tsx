import { useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, HashRouter, Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Button, Layout, PageIntro, Section } from './ui'
import { Catalogue, TreatmentDetails } from './TreatmentMenu'
import { Home, Information } from './content'
import { categories, treatments } from './catalog'
import { site } from './config'
import pages from './pages.json'
import './style.css'

const overviewImages: Record<string, string> = {about:'kireina-treatment-room',team:'kireina-relaxation-lounge',book:'massage',shop:'skincare',reviews:'facial','gift-vouchers':'gift-ritual',offers:'massage',treatments:'facial','led-light-therapy':'led-light-therapy'}

function App() {
  const location = useLocation()
  const page = location.pathname.replace(/^\/|\/$/g, '')
  const item = page.startsWith('treatment/') ? treatments.find(entry => 'treatment/' + entry.id === page) : undefined
  const category = categories.find(entry => entry.id === page)
  const categoryTreatments = category ? treatments.filter(entry => entry.category === category.id) : []
  const detail = item ?? (categoryTreatments.length === 1 ? categoryTreatments[0] : undefined)
  const info = Object.hasOwn(pages, page) ? pages[page as keyof typeof pages] : pages['404']
  const title = item?.name ?? category?.title ?? info[0]
  const description = item?.description ?? category?.description ?? info[1]

  useEffect(() => {
    const itemCategory = item && categories.find(group => group.id === item.category)?.title
    document.title = (page ? title + (itemCategory ? ' | ' + itemCategory : '') + ' | ' : '') + site.name + ' | ' + site.city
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

  return <Layout><motion.div key={location.pathname} initial={page ? {opacity:.85} : false} animate={{opacity:1}} transition={{duration:.24}}>
    {!page ? <Home/> : <>{!detail && page !== 'team' && page !== 'contact' && <PageIntro title={title} description={description} image={item?.image ?? category?.image ?? overviewImages[page] ?? 'hero'}/>}
    {detail ? <TreatmentDetails item={detail}/> : category || page === 'treatments' ? <><Catalogue key={page} category={category?.id}/>{page === 'advanced-skin' && <Section><div className="actions"><Button to="/dermapen">Dermapen</Button><Button to="/biorepeel" secondary>BioRePeel</Button><Button to="/led-light-therapy" secondary>LED Light Therapy</Button></div></Section>}{page === 'spa-packages' && <Section><Link to="/skin-packages">Explore skin packages</Link></Section>}</> : <Information page={page}/>}</>}
  </motion.div></Layout>
}
const useBrowserRouter = import.meta.env.VITE_ROUTER_MODE === 'browser'
const Router = useBrowserRouter ? BrowserRouter : HashRouter
createRoot(document.getElementById('root')!).render(<Router basename={useBrowserRouter ? import.meta.env.BASE_URL : undefined}><App/></Router>)
