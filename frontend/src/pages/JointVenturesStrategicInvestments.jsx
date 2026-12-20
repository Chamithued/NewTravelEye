import { ArrowRight, Banknote, BriefcaseBusiness, Globe2, Handshake, Leaf, Lightbulb, Sprout, Users } from 'lucide-react'
import heroImg from '../assets/subhero/Joint Ventures & Strategic Investments.jpg'
import ExploreEcosystem from '../components/ExploreEcosystem'
import FooterLinks from '../components/FooterLinks'
import content from './jointVenturesStrategicInvestmentsContent.json'

const icons = [Handshake, Globe2, Sprout, BriefcaseBusiness, Users, Lightbulb, Handshake, Globe2, Leaf, Globe2, Handshake, Banknote]
const backgrounds = ['bg-white', 'bg-[#eef4fa]', 'bg-[#FCFBF8]', 'bg-white']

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

function ArrowList({ items }) {
  return (
    <ul className="divide-y divide-[#e8eef2]">
      {items.map((item) => (
        <li key={item} className="mx-auto grid max-w-xl grid-cols-[1rem_minmax(0,1fr)] items-center gap-3 py-3 text-left text-sm leading-6 text-[#234c3a] sm:text-base">
          <ArrowRight className="h-4 w-4 text-[#2f6b3f]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

function ValueGrid({ items }) {
  return (
    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((point) => (
        <div key={point} className="flex min-h-24 items-center gap-4 rounded-2xl border border-[#eef4ef] bg-white p-4 shadow-sm">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F2F7EF] text-[#1f4f93]"><Users className="h-5 w-5" /></span>
          <p className="text-sm font-medium leading-6 text-[#141414]">{point}</p>
        </div>
      ))}
    </div>
  )
}

function Blocks({ blocks }) {
  return blocks.map((block, index) => {
    if (block.type === 'list') return <div key={index} className="mx-auto mt-8 max-w-2xl rounded-2xl border border-[#eef4ef] bg-white p-5 shadow-sm sm:p-8"><ArrowList items={block.items} /></div>
    if (block.type === 'grid') return <ValueGrid key={index} items={block.items} />
    if (block.type === 'subheading') return <h3 key={index} className="mt-10 text-xl font-bold text-[#1f4f93] sm:text-2xl">{block.text}</h3>
    if (block.type === 'tagline') return <p key={index} className="mt-3 text-lg font-semibold text-[#0f4d2f]">{block.text}</p>
    if (block.type === 'contact') {
      const [before, after] = block.text.split('info@traveleye.lk')
      return <div key={index} className="mx-auto mt-8 max-w-2xl rounded-2xl border border-[#eef4ef] bg-white p-6 shadow-sm sm:p-8"><p className="text-sm leading-7 text-[#475569] sm:text-base sm:leading-8">{before}<a href="mailto:info@traveleye.lk" className="font-semibold text-[#1f4f93]">info@traveleye.lk</a>{after}</p></div>
    }
    return <p key={index} className="mx-auto mt-5 max-w-5xl text-sm leading-7 text-[#475569] sm:text-base sm:leading-8">{block.text}</p>
  })
}

export default function JointVenturesStrategicInvestments() {
  return (
    <main className="flex flex-col bg-slate-50 text-slate-900">
      <section className="relative flex min-h-[42vh] w-full items-center overflow-hidden bg-slate-100 sm:min-h-[48vh]">
        <div className="absolute inset-0 z-0">
          <img src={heroImg} alt={content.title} className="absolute inset-0 h-full w-full object-cover object-center brightness-105" />
          <div className="absolute inset-0 bg-black/3" />
        </div>
        <div className="relative z-10 flex w-full items-center justify-center px-4 pb-10 pt-16 sm:px-6 sm:pb-12 sm:pt-20 lg:px-8 lg:pt-24">
          <div className="max-w-4xl text-center">
            <h1 style={{ fontFamily: '"League Spartan", system-ui, -apple-system, sans-serif' }} className="text-2xl font-extrabold uppercase leading-none tracking-tight text-white sm:text-4xl lg:text-5xl">{content.title}</h1>
            <p className="mt-4 text-sm font-normal text-white/95 sm:text-base lg:text-lg">{content.subtitle}</p>
          </div>
        </div>
      </section>
      {content.sections.map((section, index) => {
        const Icon = icons[index] || Handshake
        return <section key={section.title} className={`w-full px-4 py-12 sm:px-6 sm:py-16 lg:px-8 ${backgrounds[index % backgrounds.length]}`}>
          <div className="mx-auto max-w-6xl text-center">
            <SectionHeading icon={Icon} title={section.title} />
            <Blocks blocks={section.blocks} />
          </div>
        </section>
      })}
      <ExploreEcosystem />
      <FooterLinks />
    </main>
  )
}
