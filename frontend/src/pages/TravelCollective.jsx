import { Bike, Bird, BriefcaseBusiness, Camera, Church, Compass, Crown, GraduationCap, Globe2, Handshake, HeartPulse, Landmark, Network, PartyPopper, Plane, Sparkles, Sprout, Store, Tractor, Trees, Trophy, Users, UsersRound, Utensils, Waves } from 'lucide-react'
import heroImg from '../assets/client/Travel3.jpg'
import ExploreEcosystem from '../components/ExploreEcosystem'
import FooterLinks from '../components/FooterLinks'
import content from './travelCollectiveContent.json'

const at = (heading) => content.indexOf(heading)
const between = (start, end) => content.slice(at(start) + 1, at(end))
const segmentNames = ['Inbound Travel', 'Domestic Travel', 'Outbound Travel', 'Travel Corridors']
const segmentIcons = [Landmark, Store, Plane, Globe2]
const segments = segmentNames.map((title, i) => {
  const position = at(title)
  return { title, subtitle: content[position + 1], text: content[position + 2], icon: segmentIcons[i] }
})
const categoryNames = ['Pilgrimage & Spiritual Travel', 'Cycling & Active Travel', 'Birding, Wildlife & Conservation Travel', 'Film, Photography & Creative Travel', 'Culture, Heritage & History Travel', 'Nature, Eco & Landscape Travel', 'Wellness & Lifestyle Travel', 'Culinary & Food Travel', 'Rural, Agricultural & Community Travel', 'Marine & Ocean Travel', 'Celebrations & Events Travel', 'Premium & Luxury Travel', 'Family & Leisure Travel', 'Education & Learning Travel', 'Sports & Recreation Travel', 'Special Interest & Emerging Travel']
const categoryIcons = [Church, Bike, Bird, Camera, Landmark, Trees, HeartPulse, Utensils, Tractor, Waves, PartyPopper, Crown, UsersRound, GraduationCap, Trophy, Compass]
const categories = categoryNames.map((title, i) => ({ title, icon: categoryIcons[i], lines: content.slice(at(title) + 1, i === categoryNames.length - 1 ? at('DEVELOPING SPECIALISED TRAVEL BUSINESSES THROUGH TRAVELPRENEURS') : at(categoryNames[i + 1])) }))
const functionLines = between('Our core functions include:', 'Through these interconnected functions, Travel Collective connects travel business development with market access and journey delivery.')
const functionIcons = [BriefcaseBusiness, Network, Globe2, Sparkles, Plane, Handshake]
const coreFunctions = functionLines.map((line, i) => {
  const [title, description] = line.split(/\s[\u2013-]\s/)
  return { title, description, icon: functionIcons[i] }
})
const processLines = between('IDENTIFY \u2192 DEVELOP \u2192 CONNECT \u2192 MARKET \u2192 SELL \u2192 DELIVER \u2192 GROW', 'This approach connects the development of travel products with the commercial and operational activities required to bring them to market.')
const partnerLines = between('We work with:', 'Through these relationships, Travel Collective creates opportunities for business collaboration, market access and wider participation in tourism.')
const platformNames = ['TRAVELEYE HOSTNEST', 'TRAVELEYE STORYTRAILS', 'TRAVELEYE ECOSYSTEM SUPPORT SERVICES', 'TRAVELEYE DESTINATION FACILITATION CENTRES']
const platformIcons = [Store, Sparkles, Handshake, Landmark]
const platforms = platformNames.map((name, i) => {
  const line = content.find((item) => item.startsWith(name))
  return { name, description: line.slice(name.length), icon: platformIcons[i] }
})
const valueLines = between('Through its activities and partnerships, Travel Collective contributes to:', 'Our approach is guided by the wider People-Powered Tourism Framework, with a commitment to meaningful participation, collaboration, responsible business development and sustainable tourism growth.')

function SectionHeading({ icon: Icon, title }) {
  return <div className="mx-auto max-w-4xl text-center">
    <h2 className="mt-0 flex items-center justify-center gap-3 text-2xl font-bold leading-tight tracking-tight text-[#1f4f93] sm:text-4xl">
      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DFE7F3] text-[#1f4f93]"><Icon className="h-5 w-5" /></span><span>{title}</span>
    </h2>
    <div className="mx-auto mt-3 h-0.5 w-24 rounded bg-[#c28a5b]" />
  </div>
}
function Copy({ children }) {
  return <div className="mx-auto mt-6 max-w-5xl space-y-4 text-center text-sm leading-7 text-[#475569] sm:text-base sm:leading-8">{children}</div>
}
function Paragraphs({ lines }) {
  return <Copy>{lines.map((line) => <p key={line}>{line}</p>)}</Copy>
}
function CheckList({ items }) {
  return <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{items.map((item) => <li key={item} className="flex items-start gap-3 rounded-xl border border-[#e5eee8] bg-white px-4 py-3 text-sm leading-6 text-[#475569] shadow-sm sm:text-base"><span className="mt-0.5 font-bold text-green-700">{'\u2713'}</span><span>{item}</span></li>)}</ul>
}
const section = 'px-4 py-12 sm:px-6 sm:py-16 lg:px-8'

export default function TravelCollective() {
  return <main className="flex flex-col bg-slate-50 text-slate-900">
    <section className="relative flex min-h-[48vh] w-full items-center overflow-hidden bg-slate-100">
      <img src={heroImg} alt={content[0]} className="absolute inset-0 h-full w-full object-cover object-center brightness-95" />
      <div className="absolute inset-0 bg-black/12" />
      <div className="relative z-10 flex w-full justify-center px-4 py-12 text-center sm:px-6 lg:px-8"><div>
        <h1 style={{ fontFamily: '"League Spartan", system-ui, sans-serif' }} className="text-2xl font-extrabold uppercase leading-none tracking-tight text-white sm:text-4xl lg:text-5xl"><span className="block">Traveleye</span><span className="block">Travel Collective</span></h1>
        <p className="mt-3 text-sm font-bold text-white/95 sm:text-base lg:text-lg">{content[1]}</p>
        <p className="mt-2 text-sm text-white/95 sm:text-base">{content[2]}</p>
      </div></div>
    </section>
    <section className={`bg-[#FCFBF8] ${section}`}><SectionHeading icon={Sparkles} title={content[3]} /><Paragraphs lines={content.slice(4, at('Our Purpose'))} /></section>
    <section className={`bg-white ${section}`}><SectionHeading icon={Sprout} title="Our Purpose" /><Paragraphs lines={between('Our Purpose', 'What We Do')} /></section>
    <section className={`bg-[#eef4fa] ${section}`}><div className="mx-auto max-w-6xl"><SectionHeading icon={BriefcaseBusiness} title="What We Do" /><Paragraphs lines={between('What We Do', 'Our core functions include:').concat('Our core functions include:')} /><div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{coreFunctions.map(({ title, description, icon: Icon }) => <article key={title} className="rounded-2xl border-t-4 border-[#1f4f93] bg-white p-6 shadow-sm"><Icon className="h-9 w-9 text-[#1f4f93]" /><h3 className="mt-4 text-xl font-bold text-[#1f4f93]">{title}</h3><p className="mt-4 text-sm leading-7 text-[#475569] sm:text-base">{description}</p></article>)}</div><Paragraphs lines={[content[at('Through these interconnected functions, Travel Collective connects travel business development with market access and journey delivery.')]]} /></div></section>
    <section className={`bg-[#FCFBF8] ${section}`}><div className="mx-auto max-w-6xl"><SectionHeading icon={Network} title={content[at('OUR FOUR TRAVEL SEGMENTS')]} /><Paragraphs lines={between('OUR FOUR TRAVEL SEGMENTS', 'Inbound Travel')} /><div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{segments.map(({ title, subtitle, text, icon: Icon }) => <article key={title} className="rounded-2xl border-t-4 border-[#1f4f93] bg-white p-6 shadow-sm"><Icon className="h-9 w-9 text-[#1f4f93]" /><h3 className="mt-4 text-xl font-bold text-[#1f4f93]">{title}</h3><p className="mt-2 font-bold leading-6 text-[#14334a]">{subtitle}</p><p className="mt-4 text-sm leading-7 text-[#475569] sm:text-base">{text}</p></article>)}</div></div></section>
    <section className={`bg-[#eef4fa] ${section}`}><div className="mx-auto max-w-6xl"><SectionHeading icon={BriefcaseBusiness} title={content[at('OUR 16 SPECIALISED TRAVEL BUSINESS CATEGORIES')]} /><Paragraphs lines={between('OUR 16 SPECIALISED TRAVEL BUSINESS CATEGORIES', 'THE 16 SPECIALISED CATEGORIES')} /><h3 className="mt-10 text-center text-xl font-bold text-[#1f4f93] sm:text-2xl">{content[at('THE 16 SPECIALISED CATEGORIES')]}</h3><div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{categories.map(({ title, lines, icon: Icon }) => <article key={title} className="rounded-2xl border-t-4 border-[#1f4f93] bg-white p-6 shadow-sm"><Icon className="h-9 w-9 text-[#1f4f93]" /><h4 className="mt-4 text-xl font-bold text-[#1f4f93]">{title}</h4>{lines.map((line) => <p key={line} className="mt-4 text-sm leading-7 text-[#475569] sm:text-base">{line}</p>)}</article>)}</div></div></section>
    <section className={`bg-[#FCFBF8] ${section}`}><SectionHeading icon={Users} title={content[at('DEVELOPING SPECIALISED TRAVEL BUSINESSES THROUGH TRAVELPRENEURS')]} /><Copy>{between('DEVELOPING SPECIALISED TRAVEL BUSINESSES THROUGH TRAVELPRENEURS', 'How We Operate').map((line) => <p key={line} className={(line === 'ONE COLLECTIVE. SIXTEEN SPECIALISATIONS. CONNECTED GLOBAL OPPORTUNITIES.' || line === 'SPECIALISE BY WHAT WE OFFER. CONNECT THROUGH WHERE WE TRAVEL. GROW THROUGH PEOPLE AND PARTNERSHIPS.') ? 'font-bold text-[#1f4f93]' : undefined}>{line}</p>)}</Copy></section>
    <section className={`bg-white ${section}`}><div className="mx-auto max-w-6xl"><SectionHeading icon={Store} title="How We Operate" /><Paragraphs lines={between('How We Operate', 'IDENTIFY \u2192 DEVELOP \u2192 CONNECT \u2192 MARKET \u2192 SELL \u2192 DELIVER \u2192 GROW')} /><p className="mt-6 text-center text-xl font-bold leading-relaxed text-[#1f4f93] sm:text-2xl">{content[at('IDENTIFY \u2192 DEVELOP \u2192 CONNECT \u2192 MARKET \u2192 SELL \u2192 DELIVER \u2192 GROW')]}</p><CheckList items={processLines} /><Paragraphs lines={[content[at('This approach connects the development of travel products with the commercial and operational activities required to bring them to market.')]]} /></div></section>
    <section className={`bg-[#FCFBF8] ${section}`}><SectionHeading icon={Sparkles} title="Travelpreneur-Led Business Development" /><Paragraphs lines={between('Travelpreneur-Led Business Development', 'Market and Industry Connectivity')} /></section>
    <section className={`bg-white ${section}`}><div className="mx-auto max-w-6xl"><SectionHeading icon={Users} title="Market and Industry Connectivity" /><Paragraphs lines={between('Market and Industry Connectivity', 'We work with:').concat('We work with:')} /><CheckList items={partnerLines} /><Paragraphs lines={[content[at('Through these relationships, Travel Collective creates opportunities for business collaboration, market access and wider participation in tourism.')]]} /></div></section>
    <section className={`bg-[#FCFBF8] ${section}`}><div className="mx-auto max-w-6xl"><SectionHeading icon={Handshake} title="Connected Through the People-Powered Tourism Ecosystem" /><Paragraphs lines={between('Connected Through the People-Powered Tourism Ecosystem', content.find((line) => line.startsWith('TRAVELEYE HOSTNEST')))} /><div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{platforms.map(({ name, description, icon: Icon }) => <article key={name} className="flex flex-col rounded-2xl border border-[#dce6f0] bg-white p-6 shadow-sm"><Icon className="mb-4 h-9 w-9 text-[#1f4f93]" /><h3 className="text-lg font-bold leading-6 text-[#1f4f93]">{name}</h3><p className="mt-3 flex-1 text-sm leading-6 text-[#475569]">{description}</p></article>)}</div><Paragraphs lines={content.slice(at(content.find((line) => line.startsWith('TRAVELEYE DESTINATION FACILITATION CENTRES'))) + 1, at('Creating Value Through Connected Travel'))} /></div></section>
    <section className={`bg-[#eef4fa] ${section}`}><div className="mx-auto max-w-6xl"><SectionHeading icon={Sprout} title="Creating Value Through Connected Travel" /><Paragraphs lines={between('Creating Value Through Connected Travel', 'Stronger micro and small travel enterprises.')} /><CheckList items={valueLines} /><Paragraphs lines={[content[at('Our approach is guided by the wider People-Powered Tourism Framework, with a commitment to meaningful participation, collaboration, responsible business development and sustainable tourism growth.')]]} /></div></section>
    <section className={`bg-white ${section}`}><SectionHeading icon={BriefcaseBusiness} title="Let's Connect Through Travel" /><Copy>{between("Let's Connect Through Travel", 'Email: travel@traveleye.lk').slice(0, -2).map((line) => <p key={line}>{line}</p>)}<h3 className="text-xl font-bold text-[#1f4f93]">{content[at('Email: travel@traveleye.lk') - 2]}</h3><p className="italic">{content[at('Email: travel@traveleye.lk') - 1]}</p><p>{content[at('Email: travel@traveleye.lk')].split('travel@traveleye.lk')[0]}<a href="mailto:travel@traveleye.lk" className="font-semibold text-[#1f4f93] transition-colors hover:text-[#163b70]">travel@traveleye.lk</a></p></Copy></section>
    <ExploreEcosystem />
    <FooterLinks />
  </main>
}
