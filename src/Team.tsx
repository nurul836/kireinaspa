import { Link } from 'react-router-dom'
import { site } from './config'
import members from './team.json'
import { Button, Section } from './ui'


function TeamPortraits({ editorial = false }: { editorial?: boolean }) {
  return <div className={'team-grid' + (editorial ? ' team-grid-editorial' : '')}>
    {members.map((member, index) => <figure className="team-member" key={member.image}>
      <div className="team-portrait"><img
        src={import.meta.env.BASE_URL + `images/team/${member.image}-800.webp`}
        srcSet={[400,800,1600].map(width => `${import.meta.env.BASE_URL}images/team/${member.image}-${width}.webp ${width}w`).join(', ')}
        sizes={editorial ? '(max-width: 760px) 90vw, 45vw' : '(max-width: 650px) 90vw, (max-width: 1100px) 43vw, 290px'}
        alt={`${member.name} at Kireina Beauty & Spa`} width={1600} height={2000}
        loading={editorial && index < 2 ? 'eager' : 'lazy'} decoding="async"/>
      </div>
      <figcaption><span className="team-member-number" aria-hidden="true">0{index + 1}</span><h3>{member.name}</h3><p className="team-role">{member.title}</p><p className="team-bio">{member.biography}</p></figcaption>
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
