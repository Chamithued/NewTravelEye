import { ArrowRight, BriefcaseBusiness, Globe2, Handshake, Leaf, MapPinned, Plane, Sprout, Users } from 'lucide-react'
import heroImg from '../assets/subhero/Become a Travel Venture Partner.jpg'
import ExploreEcosystem from '../components/ExploreEcosystem'
import FooterLinks from '../components/FooterLinks'
import copy from './venturePartnerDocument.json'

function SectionHeading({ icon: Icon, title }) {
  return (
    <div className="mx-auto max-w-4xl text-center">
      <h2 className="mt-0 flex items-center justify-center gap-3 text-2xl font-bold leading-tight tracking-tight text-[#1f4f93] sm:text-4xl">
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DFE7F3] text-[#1f4f93]"><Icon className="h-5 w-5" /></span>
        <span>{title}</span>
      </h2>
      <div className="mx-auto mt-3 h-0.5 w-24 rounded bg-[#c28a5b]" />
    </div>
  )
}

function OpportunityList({ start, end }) {
  return (
    <ul className="mt-5 divide-y divide-[#e8eef2]">
      {copy.slice(start, end).map((item) => (
        <li key={item} className="flex items-start gap-3 py-3 text-sm leading-6 text-[#234c3a] sm:text-base">
          <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#2f6b3f]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

function PartnerCard({ icon: Icon, title, children }) {
  return (
    <article className="rounded-2xl border border-[#eef4ef] bg-white p-5 shadow-sm sm:p-8">
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#F2F7EF] text-[#1f4f93]"><Icon className="h-6 w-6" /></span>
      <h3 className="mt-4 text-xl font-bold tracking-tight text-black sm:text-2xl">{title}</h3>
      <div className="mt-4 space-y-4 text-sm leading-7 text-[#55636a] sm:text-base sm:leading-8">{children}</div>
    </article>
  )
}

function Paragraphs({ start, end }) {
  return copy.slice(start, end).map((paragraph) => <p key={paragraph}>{paragraph}</p>)
}

const travelCards = [
  { heading: 9, description: 10, label: 11, start: 12, end: 18 },
  { heading: 18, description: 19, label: 20, start: 21, end: 27 },
  { heading: 27, description: 28, label: 29, start: 30, end: 36 },
]

export default function BecomeATravelVenturePartner() {
  return (
    <main className="flex flex-col bg-slate-50 text-slate-900">
      <section className="relative flex min-h-[42vh] w-full items-center overflow-hidden bg-slate-100 sm:min-h-[48vh]">
        <div className="absolute inset-0 z-0">
          <img src={heroImg} alt={copy[0]} className="absolute inset-0 h-full w-full object-cover object-center brightness-105" />
          <div className="absolute inset-0 bg-black/3" />
        </div>
        <div className="relative z-10 flex w-full items-center justify-center px-4 pb-10 pt-16 sm:px-6 sm:pb-12 sm:pt-20 lg:px-8 lg:pt-24">
          <div className="max-w-4xl text-center">
            <h1 style={{ fontFamily: '"League Spartan", system-ui, -apple-system, sans-serif' }} className="text-2xl font-extrabold uppercase leading-none tracking-tight text-white sm:text-4xl lg:text-5xl">{copy[0]}</h1>
            <p className="mt-4 text-sm font-normal text-white/95 sm:text-base lg:text-lg">{copy[1]}</p>
          </div>
        </div>
      </section>

      <section className="w-full bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <SectionHeading icon={Plane} title={copy[1]} />
          <div className="mx-auto mt-8 max-w-5xl space-y-5 text-sm leading-7 text-slate-700 sm:text-base sm:leading-8"><Paragraphs start={2} end={6} /></div>
        </div>
      </section>

      <section className="w-full bg-[#eef4fa] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading icon={Globe2} title={copy[6]} />
          <div className="mx-auto mt-6 max-w-5xl space-y-5 text-center text-sm leading-7 text-[#475569] sm:text-base sm:leading-8"><Paragraphs start={7} end={9} /></div>
        </div>
      </section>

      <section className="w-full bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-2">
          {travelCards.map(({ heading, description, label, start, end }) => (
            <PartnerCard key={heading} icon={Plane} title={copy[heading]}>
              <p>{copy[description]}</p>
              <p className="font-bold text-[#0f4d2f]">{copy[label]}</p>
              <OpportunityList start={start} end={end} />
            </PartnerCard>
          ))}
        </div>
      </section>

      <section className="w-full bg-[#FCFBF8] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <SectionHeading icon={Sprout} title={copy[36]} />
          <div className="mx-auto mt-6 max-w-5xl space-y-5 text-sm leading-7 text-[#475569] sm:text-base sm:leading-8">
            <Paragraphs start={37} end={39} /><p className="font-bold text-[#0f4d2f]">{copy[39]}</p>
          </div>
          <div className="mx-auto max-w-3xl text-left"><OpportunityList start={40} end={47} /></div>
          <div className="mx-auto mt-6 max-w-5xl space-y-5 text-sm leading-7 text-[#475569] sm:text-base sm:leading-8"><Paragraphs start={47} end={49} /></div>
        </div>
      </section>

      <section className="w-full bg-[#eef4fa] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <SectionHeading icon={Globe2} title={copy[49]} />
          <div className="mx-auto mt-6 max-w-5xl space-y-5 text-sm leading-7 text-[#475569] sm:text-base sm:leading-8">
            <Paragraphs start={50} end={52} /><p className="font-bold text-[#0f4d2f]">{copy[52]}</p>
          </div>
          <div className="mx-auto max-w-4xl text-left"><OpportunityList start={53} end={60} /></div>
          <p className="mx-auto mt-6 max-w-5xl text-sm leading-7 text-[#475569] sm:text-base sm:leading-8">{copy[60]}</p>
        </div>
      </section>

      <section className="w-full bg-[#FCFBF8] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <SectionHeading icon={Sprout} title={copy[61]} />
          <div className="mx-auto mt-6 max-w-4xl space-y-5 text-center text-sm leading-7 text-[#475569] sm:text-base sm:leading-8"><p>{copy[62]}</p></div>
        </div>
      </section>

      <section className="w-full bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-2">
          <PartnerCard icon={MapPinned} title={copy[63]}>
            <p>{copy[64]}</p><p className="font-bold text-[#0f4d2f]">{copy[65]}</p><OpportunityList start={66} end={74} />
          </PartnerCard>
          <PartnerCard icon={Globe2} title={copy[74]}>
            <p>{copy[75]}</p><p className="font-bold text-[#0f4d2f]">{copy[76]}</p><OpportunityList start={77} end={85} /><p>{copy[85]}</p>
          </PartnerCard>
        </div>
      </section>

      <section className="w-full bg-[#eef4fa] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading icon={Handshake} title={copy[86]} />
          <p className="mx-auto mt-6 max-w-4xl text-center text-sm leading-7 text-[#475569] sm:text-base sm:leading-8">{copy[87]}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {copy.slice(88, 97).map((point) => (
              <div key={point} className="flex min-h-28 items-center gap-4 rounded-2xl border border-[#eef4ef] bg-white p-4 shadow-sm">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F2F7EF] text-[#1f4f93]"><Users className="h-5 w-5" /></span>
                <p className="text-sm font-medium leading-6 text-[#141414]">{point}</p>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-10 max-w-3xl text-center text-lg font-bold text-[#0f4d2f]">{copy[97]}</p>
        </div>
      </section>

      <section className="w-full bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <SectionHeading icon={Leaf} title={copy[98]} />
          <div className="mt-6 space-y-5 text-sm leading-7 text-[#475569] sm:text-base sm:leading-8"><Paragraphs start={99} end={102} /></div>
        </div>
      </section>

      <section className="w-full bg-[#FCFBF8] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <SectionHeading icon={Plane} title={copy[102]} />
          <div className="mt-6 space-y-5 text-sm leading-7 text-[#6b7894] sm:text-base sm:leading-8"><Paragraphs start={103} end={105} /></div>
        </div>
      </section>

      <section className="w-full bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <SectionHeading icon={BriefcaseBusiness} title={copy[105]} />
          <div className="mt-6 space-y-5 text-sm leading-7 text-[#6b7894] sm:text-base sm:leading-8"><Paragraphs start={106} end={108} /></div>
          <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-[#eef4ef] bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm leading-7 text-[#475569] sm:text-base sm:leading-8">Contact us at <a href="mailto:info@traveleye.lk" className="font-semibold text-[#1f4f93]">info@traveleye.lk</a> to begin the conversation.</p>
          </div>
        </div>
      </section>

      <ExploreEcosystem />
      <FooterLinks />
    </main>
  )
}
