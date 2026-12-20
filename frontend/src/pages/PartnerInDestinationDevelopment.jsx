import { BedDouble, BriefcaseBusiness, Building2, Compass, GraduationCap, Globe2, Handshake, HeartHandshake, Home, Info, Landmark, Leaf, Lightbulb, Link2, MapPin, MapPinned, Megaphone, Network, Plane, Route, ShieldCheck, Sprout, Store, TrendingUp, UserRound, Users, Wallet } from 'lucide-react'
import heroImg from '../assets/subhero/Partner in Destination Development.jpg'
import ExploreEcosystem from '../components/ExploreEcosystem'
import FooterLinks from '../components/FooterLinks'
import content from './partnerDestinationDocument.json'

const sections = [
  { title: 1, body: [2, 3, 4, 5, 6], icon: MapPinned, background: 'bg-white' },
  { title: 7, body: [8, 9, 10, 11, 12], icon: Globe2, background: 'bg-[#eef4fa]' },
  { title: 13, body: [14, 15], cards: [16, 17, 18, 19, 20, 21, 22, 23, 24, 25], closing: 26, icon: Compass, background: 'bg-[#FCFBF8]', columns: 'lg:grid-cols-3' },
  { title: 27, body: [28, 29], cards: [30, 31, 32, 33, 34, 35, 36, 37], closing: 38, icon: Sprout, background: 'bg-white', columns: 'lg:grid-cols-4' },
  { title: 39, body: [40, 41], cards: [42, 43, 44, 45, 46, 47, 48, 49, 50, 51], after: [52, 53], icon: Compass, background: 'bg-[#FCFBF8]', columns: 'lg:grid-cols-3' },
  { title: 54, body: [55, 56], cards: [57, 58, 59, 60, 61, 62, 63, 64, 65], closing: 66, icon: Handshake, background: 'bg-[#FCFBF8]', columns: 'lg:grid-cols-3' },
  { title: 67, body: [68, 69], cards: [70, 71, 72, 73, 74, 75, 76, 77, 78], closing: 79, icon: MapPinned, background: 'bg-[#eef4fa]', columns: 'lg:grid-cols-4' },
  { title: 80, body: [81, 82, 83, 84], icon: Leaf, background: 'bg-white' },
  { title: 85, body: [86, 87, 88, 89], icon: Globe2, background: 'bg-[#FCFBF8]' },
  { title: 90, body: [91, 92, 93], contact: 94, icon: Handshake, background: 'bg-white' },
  { title: 95, body: [96, 97], emphasis: [98, 99], icon: Sprout, background: 'bg-[#FCFBF8]' },
]

const cardIcons = {
  16: Building2, 17: Network, 18: MapPin, 19: BedDouble, 20: Store,
  21: Plane, 22: Route, 23: Info, 24: Megaphone, 25: Handshake,
  30: Users, 31: Store, 32: Sprout, 33: Globe2, 34: Network,
  35: Compass, 36: ShieldCheck, 37: HeartHandshake,
  42: Home, 43: Store, 44: BedDouble, 45: Plane, 46: UserRound,
  47: GraduationCap, 48: Landmark, 49: HeartHandshake, 50: Wallet, 51: Lightbulb,
  57: UserRound, 58: Network, 59: Store, 60: Link2, 61: Sprout,
  62: Megaphone, 63: Leaf, 64: Handshake, 65: ShieldCheck,
  70: Users, 71: Store, 72: BriefcaseBusiness, 73: Route, 74: MapPinned,
  75: Network, 76: TrendingUp, 77: Leaf, 78: HeartHandshake,
}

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

function ValueCard({ icon: Icon, children }) {
  return (
    <div className="flex min-h-28 items-center gap-4 rounded-2xl border border-[#eef4ef] bg-white p-4 shadow-sm">
      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F2F7EF] text-[#1f4f93]"><Icon className="h-5 w-5" /></span>
      <p className="text-sm font-medium leading-6 text-[#141414]">{children}</p>
    </div>
  )
}

export default function PartnerInDestinationDevelopment() {
  return (
    <main className="flex flex-col bg-slate-50 text-slate-900">
      <section className="relative flex min-h-[42vh] w-full items-center overflow-hidden bg-slate-100 sm:min-h-[48vh]">
        <div className="absolute inset-0 z-0">
          <img src={heroImg} alt={content[0]} className="absolute inset-0 h-full w-full object-cover object-center brightness-105" />
          <div className="absolute inset-0 bg-black/4" />
        </div>
        <div className="relative z-10 flex w-full items-center justify-center px-4 pb-10 pt-16 sm:px-6 sm:pb-12 sm:pt-20 lg:px-8 lg:pt-24">
          <div className="max-w-4xl text-center">
            <h1 style={{ fontFamily: '"League Spartan", system-ui, -apple-system, sans-serif' }} className="text-2xl font-extrabold uppercase leading-none tracking-tight text-white sm:text-4xl lg:text-5xl">{content[0]}</h1>
            <p className="mt-4 text-sm font-normal text-white/95 sm:text-base lg:text-lg">{content[1]}</p>
          </div>
        </div>
      </section>

      {sections.map(({ title, body, cards, after, closing, contact, emphasis, icon, background, columns }) => (
        <section key={title} className={`w-full ${background} px-4 py-12 sm:px-6 sm:py-16 lg:px-8`}>
          <div className={`mx-auto ${cards ? 'max-w-6xl' : 'max-w-5xl'} text-center`}>
            <SectionHeading icon={icon} title={content[title]} />
            <div className="mx-auto mt-6 max-w-5xl space-y-5 text-sm leading-7 text-[#475569] sm:text-base sm:leading-8">
              {body.map((index) => <p key={index}>{content[index]}</p>)}
            </div>
            {cards && <div className={`mt-8 grid gap-4 sm:grid-cols-2 ${columns}`}>{cards.map((index) => <ValueCard key={index} icon={cardIcons[index]}>{content[index]}</ValueCard>)}</div>}
            {after && <div className="mx-auto mt-8 max-w-5xl space-y-5 text-sm leading-7 text-[#475569] sm:text-base sm:leading-8">{after.map((index) => <p key={index}>{content[index]}</p>)}</div>}
            {closing && <p className="mx-auto mt-10 max-w-3xl text-center text-lg font-bold text-[#0f4d2f]">{content[closing]}</p>}
            {emphasis && <div className="mt-6 space-y-5 text-sm leading-7 text-[#6b7894] sm:text-base sm:leading-8">{emphasis.map((index) => <p key={index}><strong>{content[index]}</strong></p>)}</div>}
            {contact && <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-[#eef4ef] bg-white p-6 shadow-sm sm:p-8"><p className="text-sm leading-7 text-[#475569] sm:text-base sm:leading-8">{content[contact].split('info@traveleye.lk')[0]}<a href="mailto:info@traveleye.lk" className="font-semibold text-[#1f4f93]">info@traveleye.lk</a>{content[contact].split('info@traveleye.lk')[1]}</p></div>}
          </div>
        </section>
      ))}

      <ExploreEcosystem />
      <FooterLinks />
    </main>
  )
}
