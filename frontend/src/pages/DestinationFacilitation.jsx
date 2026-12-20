import { BriefcaseBusiness, Compass, Globe2, Handshake, House, Network, Sparkles, Sprout, Users, Workflow } from 'lucide-react'
import heroImg from '../assets/client/Facilitation4.jpg'
import ExploreEcosystem from '../components/ExploreEcosystem'
import FooterLinks from '../components/FooterLinks'

const operationIcons = [Compass, Workflow, House, BriefcaseBusiness, Network, Sparkles]
const operationAreas = [
  { title: "Local Destination Development", subtitle: "Developing Stronger and More Distinctive Destinations", paragraphs: [
    "Identifying and facilitating the development of local destinations by recognising their unique people, places, natural resources, culture, heritage, attractions, tourism potential and development opportunities.",
    "Working collaboratively with local stakeholders, this area supports destination identity development, tourism resource identification, destination planning, product development priorities and visitor readiness.",
    "It encourages balanced destination development that recognises local needs, protects natural and cultural assets, strengthens local participation and creates opportunities for sustainable tourism growth.",
    "Through this approach, individual tourism resources and opportunities can be developed as part of a connected and distinctive destination."
  ] },
  { title: "Destination Coordination & Stakeholder Collaboration", subtitle: "Bringing People and Tourism Stakeholders Together", paragraphs: [
    "Facilitating collaboration and coordination among tourism entrepreneurs, accommodation providers, experience creators, tour operators, guides, transport providers, community organisations, local authorities, tourism institutions, educational institutions and development partners.",
    "This area encourages stakeholders to work together towards shared destination development priorities rather than operating as disconnected individual businesses and organisations.",
    "By strengthening communication, relationships, local partnerships and coordinated initiatives, the platform helps build a more organised and collaborative destination environment."
  ] },
  { title: "Stay & Experience Development", subtitle: "Strengthening Local Stays and Meaningful Experiences", paragraphs: [
    "Supporting the identification, development, improvement and strengthening of distinctive accommodation and people and place-inspired tourism experiences within local destinations.",
    "Working in collaboration with TRAVELEYE HOSTNEST and TRAVELEYE STORYTRAILS, this area helps identify local accommodation opportunities, experience creators, community knowledge holders and tourism resources that can contribute to a destination's distinctive visitor offering.",
    "It encourages the development of accommodation and experiences that reflect local identity, culture, nature, heritage, hospitality and the character of each destination.",
    "Through this collaborative approach, individual stays and experiences become part of a stronger and more connected destination offering."
  ] },
  { title: "Local Tourism Enterprise Development", subtitle: "Strengthening Micro and Small Tourism Enterprises", paragraphs: [
    "Supporting the development and strengthening of micro and small tourism enterprises by encouraging local entrepreneurship, business participation, collaboration and enterprise connectivity.",
    "This area helps local tourism businesses identify opportunities, improve business readiness, strengthen their products and services, enhance visibility and participate more effectively in destination tourism.",
    "Working in collaboration with TRAVELEYE ECOSYSTEM SUPPORT SERVICES, the platform facilitates access to relevant knowledge, skills, technology, business support and development partnerships.",
    "It also encourages new tourism entrepreneurs and local communities to identify opportunities to establish and grow tourism-related enterprises.",
    "Through stronger local enterprises, destinations can generate wider economic participation, employment, entrepreneurship and income opportunities."
  ] },
  { title: "Traveller & Tour Operator Connectivity", subtitle: "Connecting Local Destinations with Travellers and Tourism Markets", paragraphs: [
    "Creating meaningful connections between local destinations, tourism enterprises, accommodation providers and experience creators with domestic and international travellers, travel agents, tour operators, travel companies and other tourism market partners.",
    "This area facilitates opportunities for local destinations to become accessible to travellers and recognised by tourism professionals who can incorporate local destinations, stays and experiences into their travel programmes and itineraries.",
    "Working closely with TRAVELEYE TRAVEL COLLECTIVE and its wider network of travel partners, the platform supports destination-market connections, travel product integration, familiarisation opportunities, trade relationships and collaborative market development.",
    "It also encourages direct connections between travellers and local tourism opportunities, helping visitors discover distinctive destinations and engage with local people, businesses and experiences.",
    "By connecting destination-level tourism supply with travel demand, this area helps create practical market opportunities for local tourism enterprises and encourages tourism spending to reach local communities."
  ] },
  { title: "Visitor Support Services & Destination Promotion", subtitle: "Improving Visitor Readiness and Destination Visibility", paragraphs: [
    "Supporting destinations to improve visitor information, local assistance, destination accessibility, visitor services and the overall readiness of local tourism environments.",
    "This area facilitates access to reliable destination information, local tourism services, accommodation, experiences, guides, transport providers and other visitor requirements.",
    "It also supports destination identity, promotional activities, digital visibility, content development, marketing collaborations and connections with relevant tourism networks and markets.",
    "Through collaboration with TRAVELEYE TRAVEL COLLECTIVE, local tourism enterprises and strategic partners, the platform helps strengthen destination visibility and improve access to tourism opportunities.",
    "By combining visitor support with destination promotion, local destinations become better prepared to welcome visitors and deliver more connected, reliable and meaningful travel experiences."
  ] },
]

const sections = [
  { title: "Strengthening Destinations Through People, Collaboration and Stewardship", icon: Sparkles, before: [
    "Every destination has its own identity, people, culture, heritage, natural environment, resources and tourism potential. However, these individual assets do not automatically become a strong tourism destination.",
    "A destination becomes stronger when its people, enterprises, attractions, accommodation, experiences, visitor services and supporting organisations are connected and developed towards a shared purpose.",
    "TRAVELEYE DESTINATION FACILITATION CENTRES is one of the five operational platforms of the TRAVELEYE People-Powered Tourism Framework. It provides a practical mechanism for developing and strengthening local destinations by facilitating collaboration, coordinating tourism stakeholders, supporting local enterprise development and connecting destinations with travellers, tour operators and tourism markets.",
    "Rather than viewing a destination as a collection of independent tourism businesses and attractions, the platform takes a connected destination development approach. It brings together local tourism enterprises, stay developers, experience creators, communities, tourism professionals, public institutions and development partners to strengthen the destination as a whole.",
    "The platform also facilitates connections between local destinations and domestic and international travellers, travel agents, tour operators and other tourism market partners, creating pathways for local tourism products and services to reach wider markets.",
    "Through people-powered development, collaboration, coordination, enterprise participation and destination stewardship, TRAVELEYE DESTINATION FACILITATION CENTRES works towards building stronger, more organised, visitor-ready and sustainable local destinations across Sri Lanka."
  ], after: [], items: [] },
  { title: "Why Destination Facilitation Matters", icon: Handshake, before: [
    "Sri Lanka has many destinations with remarkable natural, cultural, historical, spiritual and community-based tourism potential.",
    "However, the presence of attractive places and individual tourism businesses alone is not sufficient to establish a strong destination.",
    "Many local destinations face challenges such as:"
  ], after: [
    "TRAVELEYE DESTINATION FACILITATION CENTRES addresses these challenges through a coordinated, people-powered approach to destination development.",
    "By connecting local resources, enterprises, communities, tourism services and market opportunities, the platform helps destinations develop their distinctive identity, improve visitor readiness, strengthen local businesses and create greater opportunities for local economic participation.",
    "Our focus is not simply to promote destinations. It is to develop and strengthen destinations, connect them with tourism markets and create lasting opportunities for their people."
  ], items: [
    "Limited coordination among tourism stakeholders.",
    "Underdeveloped or disconnected accommodation and tourism experiences.",
    "Micro and small tourism enterprises operating independently with limited support.",
    "Insufficient visitor information and destination support services.",
    "Limited connections with domestic and international tour operators and travel markets.",
    "Underutilised local resources, skills, knowledge and enterprise opportunities.",
    "A lack of coordinated destination development and long-term stewardship."
  ] },
  { title: "Who We Work With", icon: Users, before: [
    "TRAVELEYE DESTINATION FACILITATION CENTRES works collaboratively with a diverse network of people and organisations involved in destination development and tourism.",
    "Our network includes:"
  ], after: [
    "Together, these stakeholders contribute to stronger destination ecosystems that support local enterprise development, improve visitor experiences, expand market opportunities and create lasting value for People, Places, Partnerships and Prosperity."
  ], items: [
    "Travellers and visitors.",
    "Tourism entrepreneurs and micro and small tourism enterprises.",
    "Accommodation owners and stay developers.",
    "Experience creators and local knowledge holders.",
    "Local tour operators and travel agents.",
    "National and international tour operators.",
    "Guides, transport providers and visitor service providers.",
    "Local communities and community organisations.",
    "Tourism authorities and government institutions.",
    "Local authorities and public sector organisations.",
    "Educational and training institutions.",
    "Development organisations and industry associations.",
    "Investors, business partners and strategic collaborators.",
    "Young tourism entrepreneurs and Travelpreneurs."
  ] },
  { title: "A Connected Approach to Destination Development", icon: Network, before: [
    "TRAVELEYE DESTINATION FACILITATION CENTRES recognises that a strong tourism destination is developed through the combined contribution of many people, enterprises, institutions and partnerships.",
    "Within a connected destination ecosystem:"
  ], after: [
    "TRAVELEYE DESTINATION FACILITATION CENTRES facilitates the connections between these participants, helping them work together towards stronger destinations.",
    "Through this approach, local tourism opportunities become more connected, tourism enterprises become stronger, destinations become better prepared for visitors, and local communities gain greater opportunities to participate in tourism."
  ], items: [
    "Local communities contribute identity, culture, knowledge, hospitality and local resources.",
    "Tourism enterprises provide products and services that support destination development.",
    "Stay developers create distinctive accommodation opportunities.",
    "Experience creators bring local stories, places and traditions to life.",
    "Tour operators and travel agents connect destinations with travellers and tourism markets.",
    "Travellers discover destinations, engage with local people and contribute to local economies.",
    "Public institutions support destination leadership, infrastructure and enabling environments.",
    "Development organisations and strategic partners contribute knowledge, resources, investment and collaboration."
  ] },
  { title: "The People-Powered Tourism Host Model", icon: Users, before: [
    "The People-Powered Tourism Host Model provides a framework for enabling local people, entrepreneurs, tourism professionals and community members to participate meaningfully in destination tourism.",
    "Through this model, local Hosts and Host Teams can contribute their knowledge, skills, resources, services, hospitality and entrepreneurial capabilities to the development and delivery of destination-based tourism opportunities.",
    "They may participate as accommodation Hosts, experience Hosts, guides, local service providers, community coordinators, destination facilitators and other tourism contributors.",
    "By recognising and connecting the contributions of local people, the model encourages wider participation, strengthens local ownership and creates opportunities for tourism benefits to be shared across destination communities."
  ], after: [], items: [] },
  { title: "The Role of Destination Facilitation Within the People-Powered Tourism Framework", icon: Sprout, before: [
    "TRAVELEYE DESTINATION FACILITATION CENTRES is one of the five operational platforms of the TRAVELEYE People-Powered Tourism Framework.",
    "Built upon the Framework's Guiding Principles, its Locally Grounded. Globally Aligned. foundation, Strategic Pillars and Development Models, the platform provides a practical mechanism for translating the Framework into destination-level action.",
    "Working in collaboration with:"
  ], after: [
    "Destination Facilitation brings these contributions together within local destinations.",
    "While the other platforms strengthen travel, accommodation, experiences and tourism enterprise capabilities, Destination Facilitation focuses on connecting these elements at destination level, strengthening local coordination and creating pathways between local tourism opportunities and travellers, tour operators and tourism markets.",
    "Through this integrated approach, the platform contributes to the Framework's Tourism Outcomes and supports measurable progress through the People-Powered Tourism Ecosystem Indicators."
  ], items: [
    "TRAVELEYE TRAVEL COLLECTIVE – connecting journeys through people and places.",
    "TRAVELEYE HOSTNEST – developing distinctive stays through people and place.",
    "TRAVELEYE STORYTRAILS – developing meaningful experiences through people and place.",
    "TRAVELEYE ECOSYSTEM SUPPORT SERVICES – supporting tourism through people and partnerships."
  ] },
  { title: "TRAVELEYE DESTINATION FACILITATION CENTRES", icon: Compass, before: [
    "Bringing Destination Development Closer to Local People",
    "As Sri Lanka's tourism destinations continue to evolve, TRAVELEYE ALLIANCE will progressively facilitate the establishment of TRAVELEYE DESTINATION FACILITATION CENTRES in strategic local destinations.",
    "These Centres will serve as local facilitation points within the wider TRAVELEYE People-Powered Tourism Ecosystem, bringing together destination stakeholders and supporting practical destination development initiatives.",
    "Working in partnership with local entrepreneurs, community organisations, capable destination leaders, accommodation providers, experience creators, tour operators, young tourism entrepreneurs and other stakeholders, the Centres will facilitate:"
  ], after: [
    "The Centres will help connect people, enterprises, stays, experiences, visitors, markets and partnerships within each destination.",
    "Their purpose is to strengthen local destinations from within, enabling local people and enterprises to participate in tourism development while connecting their destinations with wider tourism opportunities."
  ], items: [
    "Local destination development and coordination.",
    "Identification of tourism resources and enterprise opportunities.",
    "Development and strengthening of local stays and experiences.",
    "Support for micro and small tourism enterprises.",
    "Connections with domestic and international travellers.",
    "Relationships with local and international tour operators and travel agents.",
    "Visitor information and destination support services.",
    "Destination promotion and market connectivity.",
    "Local partnerships, investment opportunities and destination stewardship."
  ] },
  { title: "Looking Ahead", icon: Sparkles, before: [
    "We believe that strong destinations are built through strong local participation, meaningful collaboration and shared responsibility.",
    "By developing and strengthening local destination ecosystems, connecting local tourism enterprises with travellers and tour operators, and facilitating partnerships across the tourism industry, TRAVELEYE DESTINATION FACILITATION CENTRES aims to create a stronger foundation for destination-led tourism development across Sri Lanka.",
    "Our ambition is to help local destinations become more organised, connected, visitor-ready and economically inclusive, while protecting the natural, cultural and social assets that make each destination distinctive.",
    "Through People-Powered Tourism, we seek to create destinations where local people are not simply part of the tourism environment, but active contributors, entrepreneurs, Hosts and beneficiaries of tourism development."
  ], after: [], items: [] },
  { title: "Grow with TRAVELEYE ALLIANCE", icon: BriefcaseBusiness, before: [
    "Whether you are a local tourism entrepreneur, accommodation owner, experience creator, tour operator, travel agent, community organisation, tourism professional, local authority, tourism institution, development organisation, investor or strategic partner, TRAVELEYE ALLIANCE invites you to become part of the destination development network.",
    "If you have the knowledge, resources, capabilities, partnerships or commitment to strengthen a local destination, there are opportunities to collaborate and contribute.",
    "Together, we can strengthen local destinations, develop tourism enterprises, connect travellers with authentic local opportunities and create lasting value for local people and communities."
  ], after: [], items: [] },
  { title: "Strengthen Destinations Together", icon: Handshake, before: [
    "Are you interested in developing a local destination, coordinating tourism stakeholders, strengthening local tourism enterprises, connecting with travellers and tour operators, or establishing destination partnerships?",
    "TRAVELEYE DESTINATION FACILITATION CENTRES is ready to explore opportunities for collaboration and destination development.",
    "Let's work together to develop stronger local destinations through People, Places, Partnerships and Prosperity.",
    "Contact us at facilitationcentres@traveleye.lk to explore destination development and collaboration opportunities."
  ], after: [], items: [] },
]

function SectionHeading({ icon: Icon, title }) {
  return <div className="mx-auto max-w-4xl text-center">
    <h2 className="flex items-center justify-center gap-3 text-2xl font-bold leading-tight tracking-tight text-[#1f4f93] sm:text-4xl">
      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DFE7F3] text-[#1f4f93]"><Icon className="h-5 w-5" /></span>
      <span>{title}</span>
    </h2>
    <div className="mx-auto mt-3 h-0.5 w-24 rounded bg-[#c28a5b]" />
  </div>
}

function Paragraphs({ items }) {
  if (items.length === 0) return null
  return <div className="mx-auto mt-6 max-w-5xl space-y-4 text-center text-sm leading-7 text-[#475569] sm:text-base sm:leading-8">
    {items.map((item) => <p key={item}>{item.startsWith('Contact us at ') ? <>{item.slice(0, 14)}<a href="mailto:facilitationcentres@traveleye.lk" className="font-semibold text-[#1f4f93] hover:text-[#173b70]">facilitationcentres@traveleye.lk</a>{item.slice(46)}</> : item}</p>)}
  </div>
}

function CheckList({ items }) {
  return <ul className="mx-auto mt-6 grid max-w-6xl gap-3 sm:grid-cols-2 lg:grid-cols-3">{items.map((item) =>
    <li key={item} className="flex items-start gap-3 rounded-xl border border-[#e5eee8] bg-white px-4 py-3 text-sm leading-6 text-[#475569] shadow-sm sm:text-base">
      <span className="mt-0.5 font-bold text-green-700" aria-hidden="true">✓</span><span>{item}</span>
    </li>
  )}</ul>
}

function PlatformList({ items }) {
  const icons = [Globe2, House, Sparkles, BriefcaseBusiness]
  return <div className="mx-auto mt-6 grid max-w-6xl gap-3 sm:grid-cols-2">{items.map((item, index) => {
    const [title, description] = item.split(' – ')
    const Icon = icons[index]
    return <div key={item} className="rounded-xl border border-[#e5eee8] bg-white px-5 py-4 shadow-sm">
      <div className="flex items-center gap-3"><Icon className="h-6 w-6 shrink-0 text-[#1f4f93]" aria-hidden="true" /><h3 className="font-bold text-[#1f4f93]">{title}</h3></div>
      <p className="mt-2 text-sm leading-6 text-[#475569] sm:text-base">{description}</p>
    </div>
  })}</div>
}

export default function DestinationFacilitation() {
  return <main className="flex flex-col bg-slate-50 text-slate-900">
    <section className="relative flex min-h-[48vh] w-full items-center overflow-hidden bg-slate-100">
      <img src={heroImg} alt="" className="absolute inset-0 h-full w-full object-cover object-center brightness-95" />
      <div className="absolute inset-0 bg-black/30" />
      <div className="relative z-10 flex w-full justify-center px-4 py-12 text-center sm:px-6 lg:px-8">
        <div>
          <h1 style={{ fontFamily: '"League Spartan", system-ui, sans-serif' }} className="text-2xl font-extrabold uppercase leading-none tracking-tight text-white sm:text-4xl lg:text-5xl"><span className="block">TRAVELEYE</span><span className="block">DESTINATION FACILITATION CENTRES</span></h1>
          <p className="mt-3 text-sm font-bold text-white/95 sm:text-base lg:text-lg">Strengthening Destinations Through People and Stewardship</p>
          <p className="mt-2 text-sm font-semibold text-white/95 sm:text-base">People-Powered Local Destination Development and Strengthening</p>
          <p className="mt-2 text-sm font-semibold text-white/95 sm:text-base">Developing Local Destinations. Strengthening Tourism Enterprises. Connecting People, Places and Markets.</p>
        </div>
      </div>
    </section>

    <section className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <SectionHeading icon={Compass} title="Our Purpose" />
      <Paragraphs items={["To develop and strengthen local destination ecosystems by bringing together people, places, tourism enterprises, accommodation providers, experience creators, visitor services, local resources and strategic partnerships. Through destination coordination, enterprise development, visitor readiness and market connectivity, we create opportunities for local communities and micro and small tourism enterprises to participate in and benefit from tourism."]} />
    </section>

    {sections.slice(0, 2).map((section, index) => <section key={section.title} className={`${index % 2 === 0 ? 'bg-[#FCFBF8]' : 'bg-white'} px-4 py-12 sm:px-6 sm:py-16 lg:px-8`}>
      <SectionHeading icon={section.icon} title={section.title} />
      <Paragraphs items={section.before} />
      {section.items.length > 0 && <CheckList items={section.items} />}
      <Paragraphs items={section.after} />
    </section>)}

    <section className="bg-[#eef4fa] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <SectionHeading icon={Network} title="Our Areas of Operation" />
      <Paragraphs items={["TRAVELEYE DESTINATION FACILITATION CENTRES operates across six interconnected areas that contribute to the development, strengthening and sustainable growth of local destinations."]} />
      <div className="mx-auto mt-10 grid max-w-6xl gap-7 lg:grid-cols-2">{operationAreas.map((area, index) => {
        const AreaIcon = operationIcons[index]
        return <article key={area.title} className="rounded-2xl border-t-4 border-[#1f4f93] bg-[#FCFBF8] p-6 shadow-sm sm:p-8">
          <AreaIcon className="h-9 w-9 text-[#1f4f93]" aria-hidden="true" />
          <h3 className="mt-4 text-2xl font-bold text-[#1f4f93]">{area.title}</h3>
          <p className="mt-2 font-bold text-[#14334a]">{area.subtitle}</p>
          {area.paragraphs.map((paragraph) => <p key={paragraph} className="mt-4 text-sm leading-7 text-[#475569] sm:text-base">{paragraph}</p>)}
        </article>
      })}</div>
    </section>

    {sections.slice(2).map((section, index) => <section key={section.title} className={`${index % 2 === 0 ? 'bg-white' : 'bg-[#FCFBF8]'} px-4 py-12 sm:px-6 sm:py-16 lg:px-8`}>
      <SectionHeading icon={section.icon} title={section.title} />
      <Paragraphs items={section.before} />
      {section.items.length > 0 && (section.title === 'The Role of Destination Facilitation Within the People-Powered Tourism Framework' ? <PlatformList items={section.items} /> : <CheckList items={section.items} />)}
      <Paragraphs items={section.after} />
    </section>)}

    <ExploreEcosystem /><FooterLinks />
  </main>
}
