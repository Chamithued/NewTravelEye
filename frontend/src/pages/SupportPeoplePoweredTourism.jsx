import { BookOpen, BriefcaseBusiness, Building2, Compass, GraduationCap, Globe2, HandCoins, Handshake, HeartHandshake, House, Leaf, Lightbulb, MapPinned, Megaphone, Network, Palette, Plane, Share2, Sprout, Store, TrendingUp, UserRound, Users, UsersRound, Wrench } from 'lucide-react'
import heroImg from '../assets/subhero/Support People-powered tourism.jpg'
import ExploreEcosystem from '../components/ExploreEcosystem'
import FooterLinks from '../components/FooterLinks'
import copy from './supportPeoplePoweredTourismContent.json'

const sectionTitles = [
  'Be Part of Something That Creates Opportunities',
  'How You Can Support People-Powered Tourism',
  'What Are We Working Towards?',
  'Supporting the Five Platforms of the Ecosystem',
  'Who Can Support Us?',
  'Building a Network of People Who Care',
  'Be Part of the Movement',
  'Closing Reflection',
]
const icons = [Users, Globe2, Sprout, Building2, HeartHandshake, Leaf, BookOpen, Sprout]
const backgrounds = ['bg-white', 'bg-[#eef4fa]', 'bg-[#FCFBF8]', 'bg-white', 'bg-[#FCFBF8]', 'bg-[#eef4fa]', 'bg-white', 'bg-[#FCFBF8]']
const cardGroups = new Set([1, 2, 3, 4])
const cardStarts = new Set([
  'Share Your Knowledge & Expertise', 'Connect People & Opportunities', 'Promote Local Enterprises & Destinations',
  'Support Young & Aspiring Entrepreneurs', 'Support Women-Led & Community Enterprises', 'Contribute Resources & Professional Support',
  'Support Destination Development Initiatives', 'Support Through Funding & Contributions', 'Share the TRAVELEYE Vision',
])
const platformStarts = ['TRAVELEYE TRAVEL COLLECTIVE', 'TRAVELEYE HOSTNEST', 'TRAVELEYE STORYTRAILS', 'TRAVELEYE ECOSYSTEM SUPPORT SERVICES', 'TRAVELEYE DESTINATION FACILITATION CENTRES']
const listStarts = ['Young people can become tourism entrepreneurs.', 'A professional or business leader willing to share expertise.']
const listEnds = ['Local destinations can develop through people, partnerships and responsible stewardship.', 'A well-wisher who believes in creating opportunities for people and communities.']
const cardIcons = {
  1: [BookOpen, Network, Megaphone, GraduationCap, HeartHandshake, Wrench, MapPinned, HandCoins, Share2],
  2: [Lightbulb, BriefcaseBusiness, House, Palette, TrendingUp, UsersRound, Store, Compass],
  3: [Plane, House, Palette, Wrench, MapPinned],
  4: [BriefcaseBusiness, Plane, Network, Globe2, UserRound, GraduationCap, Building2, HeartHandshake],
}

function IconBadge({ icon: Icon }) {
  return <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DFE7F3] text-[#1f4f93]"><Icon className="h-5 w-5" aria-hidden="true" /></span>
}

function SectionHeading({ icon: Icon, title }) {
  return <div className="mx-auto max-w-4xl text-center"><h2 className="mt-0 flex items-center justify-center gap-3 text-2xl font-bold leading-tight tracking-tight text-[#1f4f93] sm:text-4xl"><IconBadge icon={Icon} /><span>{title}</span></h2><div className="mx-auto mt-3 h-0.5 w-24 rounded bg-[#c28a5b]" /></div>
}

function getSections() {
  return sectionTitles.map((title, index) => {
    const start = copy.indexOf(title) + 1
    const end = index + 1 < sectionTitles.length ? copy.indexOf(sectionTitles[index + 1]) : copy.length
    return copy.slice(start, end)
  })
}

function SectionContent({ paragraphs, sectionIndex }) {
  const content = []
  let cards = []
  let inList = false
  const flushCards = () => {
    if (cards.length) {
      content.push(<div key={`cards-${content.length}`} className="mx-auto mt-8 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">{cards}</div>)
      cards = []
    }
  }
  for (let i = 0; i < paragraphs.length; i++) {
    const paragraph = paragraphs[i]
    if (listStarts.includes(paragraph)) inList = true
    const platform = platformStarts.find(name => paragraph.startsWith(name))
    if (cardGroups.has(sectionIndex) && (cardStarts.has(paragraph) || platform || inList)) {
      const title = platform || paragraph
      let description = ''
      if (cardStarts.has(paragraph) || platform) description = paragraphs[++i]
      const cardIcon = cardIcons[sectionIndex][cards.length]
      cards.push(<div key={paragraph} className="flex min-h-20 flex-col items-start gap-4 rounded-lg border border-[#eef4ef] bg-white p-4 shadow-sm"><IconBadge icon={cardIcon} /><div className="text-sm leading-6 text-[#141414]">{cardStarts.has(paragraph) || platform ? <h3 className="mb-2 text-base font-bold text-[#1f4f93]">{title}</h3> : <p className="font-medium">{title}</p>}{platform && <p className="mb-2 font-medium">{paragraph.slice(platform.length)}</p>}{description && <p>{description}</p>}</div></div>)
      if (listEnds.includes(paragraph)) inList = false
    } else {
      flushCards()
      content.push(<p key={i} className="mx-auto mt-6 max-w-4xl text-center text-sm leading-7 text-[#475569] sm:text-base sm:leading-8">{sectionIndex === 6 && paragraph.startsWith('Contact us at ') ? <>Contact us at <a href="mailto:info@traveleye.lk" className="font-semibold text-[#1f4f93]">info@traveleye.lk</a> to begin the conversation.</> : paragraph}</p>)
    }
  }
  flushCards()
  return content
}

export default function SupportPeoplePoweredTourism() {
  const sections = getSections()
  return <main className="flex flex-col bg-slate-50 text-slate-900">
    <section className="relative flex min-h-[42vh] w-full items-center overflow-hidden bg-slate-100 sm:min-h-[48vh]">
      <div className="absolute inset-0 z-0"><img src={heroImg} alt={copy[0]} className="absolute inset-0 h-full w-full object-cover object-center brightness-105" /><div className="absolute inset-0 bg-black/4" /></div>
      <div className="relative z-10 flex w-full items-center justify-center px-4 pb-10 pt-16 sm:px-6 sm:pb-12 sm:pt-20 lg:px-8 lg:pt-24"><div className="max-w-4xl text-center"><h1 style={{ fontFamily: '"League Spartan", system-ui, -apple-system, sans-serif' }} className="text-2xl font-extrabold uppercase leading-none tracking-tight text-white sm:text-4xl lg:text-5xl">{copy[0]}</h1><p className="mt-4 text-sm font-normal text-white/95 sm:text-base lg:text-lg">{copy[1]}</p></div></div>
    </section>
    {sections.map((paragraphs, index) => <section key={sectionTitles[index]} className={`w-full ${backgrounds[index]} px-4 py-12 sm:px-6 sm:py-16 lg:px-8`}><div className="mx-auto max-w-6xl"><SectionHeading icon={icons[index]} title={sectionTitles[index]} /><SectionContent paragraphs={paragraphs} sectionIndex={index} /></div></section>)}
    <ExploreEcosystem />
    <FooterLinks />
  </main>
}
