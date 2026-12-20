import { BarChart3, BriefcaseBusiness, Building2, Check, ClipboardCheck, Compass, FileText, Globe2, Handshake, House, Mail, MapPinned, Megaphone, MessageCircle, Network, Plane, ShieldCheck, Users } from 'lucide-react'
import heroImg from '../assets/subhero/collectives/Traveleye Global Journeys.jpg'
import ExploreEcosystem from '../components/ExploreEcosystem'
import FooterLinks from '../components/FooterLinks'
import copy from './countryRepresentativeDocument.json'

const subheadings = new Set([
  'TRAVELEYE TRAVEL COLLECTIVE', 'TRAVELEYE HOSTNEST', 'TRAVELEYE STORYTRAILS',
  'International Market Development', 'Brand Promotion and Representation',
  'Travel Trade Partnerships', 'Business Development and Sales Opportunities',
  'Accommodation Market Connectivity', 'Experience Market Development',
  'Institutional and Strategic Partnerships', 'Market Intelligence and Feedback',
  'Relationship Development', 'An Opportunity for Sri Lankans Living Overseas',
  'Market Knowledge', 'Professional Networks',
  'Business Development Capabilities', 'Communication and Relationship Skills',
  'Entrepreneurial Mindset', 'Commitment and Integrity', 'Centralised Appointment',
  'Alliance-Level Representation', 'Coordinated Platform Engagement',
  'Platform-Specific Expertise', 'Agreed Commercial Arrangements',
  'Central Relationship Management',
])

const taglines = new Set([
  'Connecting Journeys Through People and Places',
  'Creating Distinctive Stays Through People and Place',
  'Creating Meaningful Experiences Through People and Place',
  'One Alliance. Three International Market-Facing Platforms. Global Opportunities Through People and Partnerships.',
  'Become a TRAVELEYE Country Representative.',
  'TRAVELEYE ALLIANCE SRI LANKA',
  'The Initiator and Builder of a People-Powered Tourism Ecosystem for Sri Lanka.',
  'One Alliance. Global Connections. Shared Opportunities.',
])

function ContentItem({ text }) {
  if (text.startsWith('TRAVELEYE GUIDANT ') || text.startsWith('TRAVELEYE CONNECT ')) {
    const name = text.startsWith('TRAVELEYE GUIDANT ') ? 'TRAVELEYE GUIDANT' : 'TRAVELEYE CONNECT'
    return <p><strong>{name}</strong>{text.slice(name.length)}</p>
  }
  if (text === 'EXPRESS YOUR INTEREST') {
    return (
      <div className="pt-10">
        <h2 className="flex items-center justify-center gap-3 text-2xl font-bold leading-tight text-[#1f4f93] sm:text-4xl">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#dfe7f3] text-[#1f4f93]"><Mail className="h-5 w-5" /></span>
          <span>{text}</span>
        </h2>
        <div className="mx-auto mt-4 h-0.5 w-24 rounded bg-[#c28a5b]" />
      </div>
    )
  }
  if (subheadings.has(text)) {
    return <h3 className="mt-8 text-lg font-bold text-[#1f4f93] sm:text-xl">{text}</h3>
  }
  if (taglines.has(text)) {
    return <p className="font-semibold text-[#2f6b3f]">{text}</p>
  }
  return <p>{text}</p>
}

const platformCards = [
  { start: 4, end: 9, icon: Plane },
  { start: 9, end: 14, icon: House },
  { start: 14, end: 19, icon: MapPinned },
]

function PlatformCards({ items }) {
  return (
    <>
      <div className="space-y-4 text-center text-sm leading-7 text-slate-700 sm:text-base sm:leading-8">
        {items.slice(0, 4).map((item) => <p key={item}>{item}</p>)}
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {platformCards.map(({ start, end, icon: Icon }) => (
          <article key={start} className="rounded-2xl border border-[#e5edf3] bg-white p-6 text-center shadow-sm sm:p-7">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#dfe7f3] text-[#1f4f93]"><Icon className="h-6 w-6" /></span>
            <h3 className="mt-5 text-xl font-bold leading-tight text-[#1f4f93]">{items[start]}</h3>
            <p className="mt-3 font-semibold leading-7 text-[#2f6b3f]">{items[start + 1]}</p>
            <div className="mt-5 space-y-4 text-sm leading-7 text-slate-700 sm:text-base sm:leading-8">
              {items.slice(start + 2, end).map((item) => <p key={item}>{item}</p>)}
            </div>
          </article>
        ))}
      </div>
      <p className="mt-8 text-center text-sm leading-7 text-slate-700 sm:text-base sm:leading-8">{items[19]}</p>
    </>
  )
}

const responsibilityIcons = [Globe2, Megaphone, Handshake, BriefcaseBusiness, House, MapPinned, Building2, BarChart3, Users]

function ResponsibilityCards({ items }) {
  return (
    <>
      <div className="space-y-4 text-center text-sm leading-7 text-slate-700 sm:text-base sm:leading-8">
        {items.slice(0, 2).map((item) => <p key={item}>{item}</p>)}
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {responsibilityIcons.map((Icon, index) => (
          <article key={items[index * 2 + 2]} className="rounded-2xl border border-[#e5edf3] bg-white p-6 text-center shadow-sm sm:p-7">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#dfe7f3] text-[#1f4f93]"><Icon className="h-6 w-6" /></span>
            <h3 className="mt-5 text-xl font-bold leading-tight text-[#1f4f93]">{items[index * 2 + 2]}</h3>
            <p className="mt-4 text-sm leading-7 text-slate-700 sm:text-base sm:leading-8">{items[index * 2 + 3]}</p>
          </article>
        ))}
      </div>
    </>
  )
}

function CandidateList({ items }) {
  return (
    <div className="text-center text-sm leading-7 text-slate-700 sm:text-base sm:leading-8">
      <p>{items[0]}</p>
      <h3 className="mt-8 text-lg font-bold text-[#1f4f93] sm:text-xl">{items[1]}</h3>
      <p className="mt-4">{items[2]}</p>
      <p className="mt-4">{items[3]}</p>
      <p className="mt-6 font-bold text-[#1f4f93]">{items[4]}</p>
      <p className="mt-8">{items[5]}</p>
      <ul className="mx-auto mt-5 grid max-w-5xl gap-3 text-left sm:grid-cols-2">
        {items.slice(6, 15).map((item) => (
          <li key={item} className="flex items-start gap-3 rounded-xl bg-white px-4 py-3">
            <Check className="mt-1 h-5 w-5 shrink-0 text-[#2f6b3f]" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <p className="mt-8">{items[15]}</p>
    </div>
  )
}

const qualityIcons = [Globe2, Users, BriefcaseBusiness, MessageCircle, Compass, ShieldCheck]

function QualityCards({ items }) {
  return (
    <>
      <p className="text-center text-sm leading-7 text-slate-700 sm:text-base sm:leading-8">{items[0]}</p>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {qualityIcons.map((Icon, index) => (
          <article key={items[index * 2 + 1]} className="rounded-2xl border border-[#e5edf3] bg-white p-6 text-center shadow-sm sm:p-7">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#dfe7f3] text-[#1f4f93]"><Icon className="h-6 w-6" /></span>
            <h3 className="mt-5 text-xl font-bold leading-tight text-[#1f4f93]">{items[index * 2 + 1]}</h3>
            <p className="mt-4 text-sm leading-7 text-slate-700 sm:text-base sm:leading-8">{items[index * 2 + 2]}</p>
          </article>
        ))}
      </div>
    </>
  )
}

function OpportunityPoints({ items }) {
  return (
    <div className="text-center text-sm leading-7 text-slate-700 sm:text-base sm:leading-8">
      <p>{items[0]}</p>
      <p className="mt-4">{items[1]}</p>
      <ul className="mx-auto mt-8 grid max-w-5xl gap-3 text-left sm:grid-cols-2">
        {items.slice(2, 11).map((item) => (
          <li key={item} className="flex items-start gap-3 rounded-xl bg-white px-4 py-3">
            <Check className="mt-1 h-5 w-5 shrink-0 text-[#2f6b3f]" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <p className="mt-8">{items[11]}</p>
    </div>
  )
}

const modelIcons = [ClipboardCheck, ShieldCheck, Network, BriefcaseBusiness, FileText, Handshake]
const sectionIcons = [Globe2, Network, Plane, BriefcaseBusiness, Users, ShieldCheck, Compass, ClipboardCheck, BarChart3, MapPinned, Handshake]

function SectionIcon({ index }) {
  const Icon = sectionIcons[index]
  return <Icon className="h-5 w-5" />
}

function RepresentationModelCards({ items }) {
  return (
    <>
      <div className="space-y-4 text-center text-sm leading-7 text-slate-700 sm:text-base sm:leading-8">
        {items.slice(0, 2).map((item) => <p key={item}>{item}</p>)}
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {modelIcons.map((Icon, index) => (
          <article key={items[index * 2 + 2]} className="rounded-2xl border border-[#e5edf3] bg-white p-6 text-center shadow-sm sm:p-7">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#dfe7f3] text-[#1f4f93]"><Icon className="h-6 w-6" /></span>
            <h3 className="mt-5 text-xl font-bold leading-tight text-[#1f4f93]">{items[index * 2 + 2]}</h3>
            <p className="mt-4 text-sm leading-7 text-slate-700 sm:text-base sm:leading-8">{items[index * 2 + 3]}</p>
          </article>
        ))}
      </div>
    </>
  )
}

function MarketCriteriaPoints({ items }) {
  return (
    <div className="text-center text-sm leading-7 text-slate-700 sm:text-base sm:leading-8">
      <div className="space-y-4">{items.slice(0, 3).map((item) => <p key={item}>{item}</p>)}</div>
      <ul className="mx-auto mt-8 grid max-w-5xl gap-3 text-left sm:grid-cols-2">
        {items.slice(3, 9).map((item) => (
          <li key={item} className="flex items-start gap-3 rounded-xl bg-white px-4 py-3">
            <Check className="mt-1 h-5 w-5 shrink-0 text-[#2f6b3f]" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <p className="mt-8">{items[9]}</p>
    </div>
  )
}

export default function BecomeATraveleyeCountryRepresentative() {
  return (
    <main className="flex flex-col bg-slate-50 text-slate-900">
      <section className="relative flex min-h-[42vh] items-center overflow-hidden bg-[#173d64] sm:min-h-[48vh]">
        <img src={heroImg} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="relative mx-auto max-w-5xl px-4 py-20 text-center text-white sm:px-6 lg:px-8">
          <h1 style={{ fontFamily: '"League Spartan", system-ui, sans-serif' }} className="text-3xl font-extrabold uppercase leading-tight tracking-tight sm:text-5xl">{copy.title}</h1>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-white/95 sm:text-xl">{copy.subtitle}</p>
        </div>
      </section>

      {copy.sections.map((section, index) => (
        <section key={section.title || 'introduction'} className={`px-4 py-12 sm:px-6 sm:py-16 lg:px-8 ${index % 2 ? 'bg-[#eef4fa]' : 'bg-white'}`}>
          <div className={`mx-auto ${[2, 3, 5, 7].includes(index) ? 'max-w-7xl' : 'max-w-5xl'}`}>
            {(section.title || index === 0) && (
              <div className="mb-8 text-center">
                <h2 className="flex items-center justify-center gap-3 text-2xl font-bold leading-tight text-[#1f4f93] sm:text-4xl">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#dfe7f3] text-[#1f4f93]"><SectionIcon index={index} /></span>
                  <span>{section.title || copy.subtitle}</span>
                </h2>
                <div className="mx-auto mt-4 h-0.5 w-24 rounded bg-[#c28a5b]" />
              </div>
            )}
            {index === 2 ? <PlatformCards items={section.items} /> : index === 3 ? <ResponsibilityCards items={section.items} /> : index === 4 ? <CandidateList items={section.items} /> : index === 5 ? <QualityCards items={section.items} /> : index === 6 ? <OpportunityPoints items={section.items} /> : index === 7 ? <RepresentationModelCards items={section.items} /> : index === 8 ? <MarketCriteriaPoints items={section.items} /> : (
              <div className="space-y-4 text-center text-sm leading-7 text-slate-700 sm:text-base sm:leading-8">
                {section.items.map((item, itemIndex) => <ContentItem key={`${itemIndex}-${item}`} text={item} />)}
              </div>
            )}
          </div>
        </section>
      ))}
      <ExploreEcosystem />
      <FooterLinks />
    </main>
  )
}
