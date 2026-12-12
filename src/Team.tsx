import { Link } from 'react-router-dom'
import { site } from './config'
import { Button, Section } from './ui'

const members = [
  { name: 'Taryn', image: 'taryn' },
  { name: 'Sophie', image: 'kyra' },
  { name: 'Chloe', image: 'chloe' },
  { name: 'Kyra', image: 'sophie' },
]

function TeamPortraits({ editorial = false }: { editorial?: boolean }) {
  return <div className={'team-grid' + (editorial ? ' team-grid-editorial' : '')}>
    {members.map((member, index) => <figure className="team-member" key={member.image}>
      <div className="team-portrait"><img
        src={import.meta.env.BASE_URL + `images/team/${member.image}-800.webp`}
        srcSet={[400,800,1600].map(width => `${import.meta.env.BASE_URL}images/team/${member.image}-${width}.webp ${width}w`).join(', ')}
        sizes={editorial ? '(max-width: 650px) 44vw, (max-width: 1344px) 43vw, 580px' : '(max-width: 650px) 44vw, (max-width: 1100px) 43vw, 290px'}
        alt={`${member.name} at Kireina Beauty & Spa`} width={1600} height={2000}
        loading={editorial && index < 2 ? 'eager' : 'lazy'} decoding="async"/>
      </div>
      <figcaption><span className="team-member-number" aria-hidden="true">0{index + 1}</span><span>{member.name}</span></figcaption>
    </figure>)}
  </div>
}

export function TeamSection() {
  return <Section className="team-section"><div className="section-heading team-section-heading">
    <div><p className="eyebrow">The people behind Kireina</p><h2>Meet Our Team</h2></div>
  </div><TeamPortraits/><div className="actions centre"><Button to="/team" secondary>Meet Our Team</Button></div></Section>
}

export function TeamPage() {
  return <><section className="team-page-intro"><div className="wrap">
    <Link className="crumb" to="/">Home</Link><p className="eyebrow">Our Team</p>
    <h1>Meet the Faces Behind Kireina.</h1>
  </div></section>
  <Section className="team-page-portraits"><TeamPortraits editorial/></Section>
  <Section className="team-booking"><div className="centred"><p className="eyebrow">A little time for you</p><h2>Your next visit awaits.</h2><div className="actions centre"><Button to={site.booking}>Book Your Appointment</Button></div></div></Section></>
}
