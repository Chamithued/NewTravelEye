import { Compass, Globe2, HeartHandshake, Leaf, MapPinned, Sprout, BedDouble, Route, BriefcaseBusiness, Landmark, ShoppingBasket, Palette, MessageCircle, Binoculars, Recycle, CarFront } from 'lucide-react'
import heroImg from '../assets/subhero/Travel with Purpose.jpg'
import ExploreEcosystem from '../components/ExploreEcosystem'
import FooterLinks from '../components/FooterLinks'

const choices = [
  ['Choose Locally Owned Stays', 'Experience the hospitality of local hosts and support locally owned accommodation businesses.'],
  ['Discover People-Inspired Experiences', 'Participate in experiences developed around local knowledge, traditions, skills, culture and creativity.'],
  ['Support Local Products & Producers', 'Discover and purchase products made by local artisans, farmers, craftspeople and small businesses.'],
  ['Connect with Local Communities', 'Learn about local lifestyles, traditions, heritage and everyday life through meaningful interactions.'],
  ['Explore Beyond Conventional Destinations', 'Discover lesser-known places and emerging destinations across Sri Lanka.'],
  ['Travel Responsibly', 'Respect local cultures, communities, traditions and the natural environment.'],
  ['Choose Local Services', 'Where possible, engage local guides, experience providers, transport operators and other tourism service providers.'],
]
const platforms = [
  ['TRAVELEYE TRAVEL COLLECTIVE', 'Connecting Journeys Through People and Places', 'Discover travel opportunities across inbound, outbound and domestic tourism, including specialised journeys, cultural explorations, heritage trails, spiritual journeys, nature, adventure and other travel interests.'],
  ['TRAVELEYE HOSTNEST', 'Creating Distinctive Stays Through People and Place', 'Experience distinctive accommodation developed around local character, hospitality, culture, nature and the stories of each destination.'],
  ['TRAVELEYE STORYTRAILS', 'Creating Meaningful Experiences Through People and Place', 'Discover meaningful visitor experiences created through local knowledge, traditions, creativity, lifestyles, natural resources and community connections.'],
  ['TRAVELEYE ECOSYSTEM SUPPORT SERVICES', 'Supporting Tourism Through People and Partnerships', 'Connect with tourism services, local enterprises and supporting networks that help make meaningful travel experiences possible.'],
  ['TRAVELEYE DESTINATION FACILITATION CENTRES', 'Strengthening Destinations Through People and Stewardship', 'Discover local destinations through their people, enterprises, attractions, experiences and visitor services.'],
]
const choiceIcons = [BedDouble, Palette, ShoppingBasket, MessageCircle, Binoculars, Recycle, CarFront]
const platformIcons = [Route, BedDouble, Compass, BriefcaseBusiness, Landmark]
const opportunities = [
  'Create business opportunities for local entrepreneurs.',
  'Strengthen micro and small tourism enterprises.',
  'Support women and young people entering tourism.',
  'Generate income for local families and communities.',
  'Create opportunities for artisans, farmers, guides and experience creators.',
  'Encourage the preservation of local culture, heritage and traditions.',
  'Strengthen emerging tourism destinations.',
]
function IconBadge({ icon: Icon }) {
  return <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DFE7F3] text-[#1f4f93]"><Icon className="h-5 w-5" aria-hidden="true" /></span>
}
function SectionHeading({ icon: Icon, title }) {
  return <div className="mx-auto max-w-4xl text-center"><h2 className="mt-0 flex items-center justify-center gap-3 text-2xl font-bold leading-tight tracking-tight text-[#1f4f93] sm:text-4xl"><IconBadge icon={Icon} /><span>{title}</span></h2><div className="mx-auto mt-3 h-0.5 w-24 rounded bg-[#c28a5b]" /></div>
}
function TextBlock({ children }) {
  return <div className="mx-auto mt-6 max-w-4xl space-y-5 text-center text-sm leading-7 text-[#475569] sm:text-base sm:leading-8">{children}</div>
}
function Section({ icon, title, background = 'bg-white', children }) {
  return <section className={`w-full ${background} px-4 py-12 sm:px-6 sm:py-16 lg:px-8`}><div className="mx-auto max-w-6xl"><SectionHeading icon={icon} title={title} />{children}</div></section>
}
export default function TravelWithPurpose() {
  return <main className="flex flex-col bg-slate-50 text-slate-900">
    <section className="relative flex min-h-[42vh] w-full items-center overflow-hidden bg-slate-100 sm:min-h-[48vh]"><div className="absolute inset-0 z-0"><img src={heroImg} alt="Travel With Purpose" className="absolute inset-0 h-full w-full object-cover object-center brightness-105" /><div className="absolute inset-0 bg-black/4" /></div><div className="relative z-10 flex w-full items-center justify-center px-4 pb-10 pt-16 sm:px-6 sm:pb-12 sm:pt-20 lg:px-8 lg:pt-24"><div className="max-w-4xl text-center"><h1 style={{ fontFamily: '"League Spartan", system-ui, -apple-system, sans-serif' }} className="text-2xl font-extrabold uppercase leading-none tracking-tight text-white sm:text-4xl lg:text-5xl">Travel With Purpose</h1><p className="mt-4 text-sm font-normal text-white/95 sm:text-base lg:text-lg">Discover Sri Lanka. Connect with People. Make Your Journey Meaningful.</p></div></div></section>
    <Section icon={MapPinned} title="Travel Beyond the Ordinary"><TextBlock><p>Travel is more than visiting places, seeing attractions and experiencing new surroundings. It is also an opportunity to connect with people, discover different ways of life, appreciate local cultures and contribute to the communities and destinations we visit.</p><p>Every journey creates opportunities. The choices travellers make about where they stay, what they experience, whom they travel with and what they purchase can help create meaningful economic opportunities for local people and enterprises.</p><p>Through the TRAVELEYE People-Powered Tourism Ecosystem, we invite travellers to discover Sri Lanka through journeys that connect them with its people, places, cultures, traditions and local enterprises.</p><p>Travel with purpose. Discover more. Connect deeper. Make a difference.</p></TextBlock></Section>
    <Section icon={Globe2} title="Make Your Travel Choices Meaningful" background="bg-[#eef4fa]"><TextBlock><p>We believe that tourism becomes more meaningful when travellers actively connect with the people and places they visit.</p><p>You can contribute to this approach through simple but meaningful travel choices:</p></TextBlock><div className="mx-auto mt-8 grid max-w-5xl gap-4 sm:grid-cols-2">{choices.map(([title, description], index) => <div key={title} className="flex min-h-20 flex-col items-start gap-4 rounded-lg border border-[#eef4ef] bg-white p-4 shadow-sm"><IconBadge icon={choiceIcons[index]} /><div className="text-sm leading-6"><h3 className="font-bold text-[#1f4f93]">{title}</h3><p className="mt-2 text-[#141414]">{description}</p></div></div>)}</div><TextBlock><p>Every thoughtful choice can help strengthen local tourism enterprises and create opportunities for people.</p></TextBlock></Section>
    <Section icon={Sprout} title="Discover Sri Lanka Through the TRAVELEYE Ecosystem" background="bg-[#FCFBF8]"><TextBlock><p>Our five operational platforms provide different ways to discover Sri Lanka through people and places.</p></TextBlock><div className="mt-8 grid gap-4 sm:grid-cols-2">{platforms.map(([title, subtitle, description], index) => <div key={title} className="flex min-h-24 flex-col items-start gap-4 rounded-lg border border-[#eef4ef] bg-white p-4 shadow-sm"><IconBadge icon={platformIcons[index]} /><div className="text-sm leading-6 text-[#141414]"><h3 className="font-bold text-[#1f4f93]">{title}</h3><p className="font-medium text-[#1f4f93]">{subtitle}</p><p className="mt-2">{description}</p></div></div>)}</div><TextBlock><p>Together, these platforms help connect travellers with the people and enterprises that make each destination distinctive.</p></TextBlock></Section>
    <Section icon={HeartHandshake} title="Your Journey Can Create Opportunities for Others"><TextBlock><p>When travellers choose locally owned accommodation, engage local experience providers, purchase local products and explore community-based destinations, their travel expenditure can contribute directly to local economic activity.</p><p>These choices can help:</p></TextBlock><div className="mx-auto mt-8 grid max-w-5xl gap-4 sm:grid-cols-2">{opportunities.map(point => <div key={point} className="flex min-h-20 items-start gap-4 rounded-lg border border-[#eef4ef] bg-white p-4 shadow-sm"><IconBadge icon={Leaf} /><p className="text-sm font-medium leading-6 text-[#141414]">{point}</p></div>)}</div><TextBlock><p>We believe that local people should not simply be part of the background of tourism. They should have meaningful opportunities to participate in, develop and benefit from it.</p></TextBlock></Section>
    <Section icon={Globe2} title="Travel With Greater Meaning" background="bg-[#eef4fa]"><TextBlock><p>Whether you are travelling independently, with family, as a couple, with friends or as part of an organised group, you can make conscious choices that bring you closer to the people and places you visit.</p><p>We welcome travellers who are curious about local cultures, interested in authentic experiences, respectful of communities and committed to discovering destinations beyond conventional travel.</p></TextBlock></Section>
    <Section icon={Leaf} title="Become Part of a People-Powered Travel Experience"><TextBlock><p>Explore Sri Lanka through journeys, stays and experiences that connect you with its people and places.</p><p>Discover local stories. Meet local people. Experience local life. Support local enterprises.</p><p>Travel with purpose. Let your journey create opportunities.</p></TextBlock></Section>
    <Section icon={Globe2} title="Begin Your Journey" background="bg-[#FCFBF8]"><TextBlock><p>Whether you are planning a holiday, a cultural exploration, a spiritual journey, an adventure or a meaningful experience in Sri Lanka, TRAVELEYE invites you to discover a different way of travelling.</p><p>Explore the opportunities within our ecosystem and begin planning your journey.</p></TextBlock><div className="mx-auto mt-8 max-w-2xl rounded-lg border border-[#eef4ef] bg-white p-6 text-center shadow-sm sm:p-8"><p className="text-sm leading-7 text-[#475569] sm:text-base sm:leading-8">Contact us at <a href="mailto:info@traveleye.lk" className="font-semibold text-[#1f4f93]">info@traveleye.lk</a> to begin your conversation.</p></div></Section>
    <Section icon={Compass} title="Closing Reflection"><TextBlock><p>A meaningful journey is not measured only by the places we visit or the experiences we collect.</p><p>It is also reflected in the people we meet, the cultures we appreciate, the local enterprises we support and the connections we create along the way.</p><p>Because travel has the power to do more than take us to new places.</p><p>It can connect people, strengthen communities and create opportunities through every journey.</p></TextBlock></Section>
    <ExploreEcosystem /><FooterLinks />
  </main>
}
